// The core loop: for every client, find texts that are due, send each exactly once, record what happened.

import { localNow } from './time.js';
import { checkClient, dueMessages } from './schedule.js';
import { renderMessage, sanitize } from './render.js';
import { sendSms } from './twilio.js';
import { writeMorningText } from './ai.js';
import { confirmationText, phoneKey, withBrand } from './brand.js';

const MAX_ATTEMPTS = 3;
const flag = (k) => process.env[k] === 'true';

export function publicBase() {
  return (process.env.PUBLIC_URL || process.env.URL || '').replace(/\/$/, '');
}

function statusCallbackFor(key) {
  const base = publicBase();
  return base ? `${base}/api/sms-status?k=${encodeURIComponent(key)}` : undefined;
}

export function welcomeText(client) {
  if (process.env.WELCOME_TEXT && process.env.WELCOME_TEXT !== 'off') {
    return sanitize(process.env.WELCOME_TEXT.replace('{name}', client.name ?? ''));
  }
  return confirmationText();
}

/**
 * Has this client signed up on /join (and not replied STOP since)?
 * Texts only go to clients who agreed on the sign-up page: that's what the carrier registration promises.
 * Set REQUIRE_SIGNUP=false only if every client agreed some other documented way.
 */
export async function signupStatus(client, stores) {
  const key = phoneKey(client.phone);
  const [signup, optout] = await Promise.all([
    stores.signups.get(`phone/${key}`, { type: 'json' }),
    stores.state.get(`optout/${key}`, { type: 'json' }),
  ]);
  if (optout) return { ok: false, state: 'opted-out', at: optout.at };
  if (signup?.consent) return { ok: true, state: 'signed-up', at: signup.at };
  if (signup) return { ok: false, state: 'no-consent', at: signup.at };
  return { ok: false, state: 'not-signed-up' };
}

/** Body for one due message. AI messages fall back to their `fallback` text if Claude can't be reached. */
export async function bodyFor(client, m, writeAi = writeMorningText) {
  if (m.kind !== 'ai') return { body: withBrand(renderMessage(m, client, m.ymd)) };
  try {
    return { body: withBrand(await writeAi(client, m.ymd)) };
  } catch (e) {
    if (!m.fallback) throw e;
    return { body: withBrand(renderMessage({ text: m.fallback }, client, m.ymd)), note: `AI failed, sent fallback: ${e.message}` };
  }
}

/**
 * Claim a key so two overlapping runs can't both send it.
 * Returns the attempt number, or null if it's already handled.
 */
async function claim(store, key, record) {
  const first = await store.setJSON(key, { ...record, status: 'sending', attempts: 1 }, { onlyIfNew: true });
  if (first.modified) return 1;
  const existing = await store.getWithMetadata(key, { type: 'json' });
  if (!existing) return null;
  const d = existing.data;
  if (d.status !== 'failed' || (d.attempts ?? 1) >= MAX_ATTEMPTS) return null;
  const attempts = (d.attempts ?? 1) + 1;
  const retry = await store.setJSON(key, { ...d, ...record, status: 'sending', attempts }, { onlyIfMatch: existing.etag });
  return retry.modified ? attempts : null;
}

async function maybeWelcome(client, stores, send, dry) {
  if (client.welcome === false || process.env.WELCOME_TEXT === 'off') return;
  const key = `${dry ? 'dry/' : ''}welcomed/${phoneKey(client.phone)}`;
  const res = await stores.state.setJSON(key, { at: new Date().toISOString(), by: 'first-reminder' }, { onlyIfNew: true });
  if (!res.modified) return; // already got the sign-up confirmation or an earlier welcome
  const body = welcomeText(client);
  if (dry) return console.log(`[dry-run] welcome -> ${client.slug}: ${body}`);
  try {
    await send({ to: client.phone, body });
  } catch (e) {
    await stores.state.delete(key); // try again next time
    throw e;
  }
}

async function deliver(client, m, { stores, send, writeAi, dry, now }) {
  const key = (dry ? 'dry/' : '') + m.key;
  const base = { slug: client.slug, ymd: m.ymd, time: m.time, kind: m.kind, at: now.toISOString() };
  const attempts = await claim(stores.sent, key, base);
  if (!attempts) return { key, skipped: true };

  let body;
  try {
    const out = await bodyFor(client, m, writeAi);
    body = out.body;
    await maybeWelcome(client, stores, send, dry);
    if (dry) {
      console.log(`[dry-run] ${client.slug} ${m.ymd} ${m.time}: ${body}`);
      await stores.sent.setJSON(key, { ...base, status: 'dry-run', attempts, body, note: out.note });
      return { key, status: 'dry-run', body };
    }
    const msg = await send({ to: client.phone, body, statusCallback: statusCallbackFor(key) });
    await stores.sent.setJSON(key, { ...base, status: 'sent', attempts, body, sid: msg.sid, twilioStatus: msg.status, note: out.note });
    return { key, status: 'sent', sid: msg.sid };
  } catch (e) {
    console.error(`[failed] ${key} (attempt ${attempts}): ${e.message}`);
    await stores.sent.setJSON(key, { ...base, status: 'failed', attempts, body, error: e.message });
    return { key, status: 'failed', error: e.message };
  }
}

/** One scheduled run. Safe to call as often as you like: everything is deduped. */
export async function runTick({ clients, stores, now = new Date(), send = sendSms, writeAi = writeMorningText }) {
  if (flag('PAUSED')) return { paused: true, results: [] };
  const dry = flag('DRY_RUN');
  const requireSignup = process.env.REQUIRE_SIGNUP !== 'false';
  const catchup = Number(process.env.CATCHUP_MINUTES || 60);
  const results = [];
  await Promise.all(
    clients.map(async (client) => {
      try {
        const problems = checkClient(client);
        if (problems.length) {
          // A half-filled client file never texts anyone.
          console.warn(`[skipped] ${problems.join('; ')}`);
          return;
        }
        const { ymd, minutes } = localNow(now, client.timezone);
        const due = dueMessages(client, ymd, minutes, catchup);
        if (!due.length) return;

        const status = await signupStatus(client, stores);
        if (status.state === 'opted-out' || (requireSignup && !status.ok)) {
          console.warn(`[skipped] ${client.slug}: ${status.state}, ${due.length} text(s) not sent`);
          for (const m of due) results.push({ key: m.key, skipped: status.state });
          return;
        }
        for (const m of due) results.push(await deliver(client, m, { stores, send, writeAi, dry, now }));
      } catch (e) {
        console.error(`[client error] ${client.slug}: ${e.message}`);
        results.push({ key: client.slug, status: 'failed', error: e.message });
      }
    }),
  );
  return { dry, results };
}
