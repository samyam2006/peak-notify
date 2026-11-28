// Backs the admin page (public/index.html). Every request needs the ADMIN_KEY.
//   GET  /api/admin?date=YYYY-MM-DD     each client's texts for that day + what happened to them
//   POST /api/admin {action:"test", slug, slot, date, to:"owner"|"client"}   send one now
//   POST /api/admin {action:"ai-preview", slug, date}                        see today's AI text without sending

import { timingSafeEqual } from 'node:crypto';
import clients from '../../clients/index.js';
import { openStores } from '../../lib/stores.js';
import { checkClient, messagesForDate } from '../../lib/schedule.js';
import { renderMessage, segments } from '../../lib/render.js';
import { localNow, prettyTime } from '../../lib/time.js';
import { sendSms, twilioConfigured } from '../../lib/twilio.js';
import { aiConfigured, writeMorningText } from '../../lib/ai.js';
import { bodyFor, publicBase, signupStatus } from '../../lib/engine.js';
import { withBrand } from '../../lib/brand.js';

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

function authorized(req) {
  const want = process.env.ADMIN_KEY;
  const got = req.headers.get('x-admin-key') || '';
  if (!want || want.length < 12) return false;
  const a = Buffer.from(want);
  const b = Buffer.from(got);
  return a.length === b.length && timingSafeEqual(a, b);
}

const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '');
const mask = (p) => (p ? p.slice(0, -4).replace(/\d/g, '•') + p.slice(-4) : '');

async function day(client, date, stores) {
  const sent = stores.sent;
  const local = localNow(new Date(), client.timezone);
  const ymd = isDate(date) ? date : local.ymd;
  const prefix = (process.env.DRY_RUN === 'true' ? 'dry/' : '') + `${client.slug}/${ymd}/`;
  const messages = await Promise.all(
    messagesForDate(client, ymd).map(async (m) => {
      const rec = await sent.get(prefix + m.slot, { type: 'json' });
      const text = m.kind === 'ai' ? null : withBrand(renderMessage(m, client, ymd));
      const shown = rec?.body ?? text;
      return {
        slot: m.slot,
        time: m.time,
        pretty: prettyTime(m.time),
        kind: m.kind,
        text: shown,
        segments: shown ? segments(shown) : null,
        status: rec?.status ?? 'scheduled',
        twilioStatus: rec?.twilioStatus ?? null,
        errorCode: rec?.errorCode ?? null,
        error: rec?.error ?? null,
        note: rec?.note ?? null,
      };
    }),
  );
  const hh = String(Math.floor(local.minutes / 60)).padStart(2, '0');
  const mm = String(local.minutes % 60).padStart(2, '0');
  return {
    slug: client.slug,
    name: client.name,
    phone: mask(client.phone),
    timezone: client.timezone,
    site: client.site,
    date: ymd,
    localTime: `${local.ymd} ${prettyTime(`${hh}:${mm}`)}`,
    active: client.active !== false,
    signup: await signupStatus(client, stores),
    problems: checkClient(client),
    messages,
  };
}

export default async (req) => {
  if (!authorized(req)) return json({ error: 'Wrong or missing admin key. Set ADMIN_KEY (12+ characters) in Netlify.' }, 401);
  const stores = openStores();

  if (req.method === 'GET') {
    const date = new URL(req.url).searchParams.get('date');
    const list = await Promise.all(clients.map((c) => day(c, date, stores)));
    const { blobs } = await stores.replies.list();
    const recent = blobs.map((b) => b.key).sort().reverse().slice(0, 25);
    const replies = (await Promise.all(recent.map((k) => stores.replies.get(k, { type: 'json' })))).filter(Boolean);
    const { blobs: signupBlobs } = await stores.signups.list({ prefix: 'log/' });
    const signupKeys = signupBlobs.map((b) => b.key).sort().reverse().slice(0, 25);
    const signups = (await Promise.all(signupKeys.map((k) => stores.signups.get(k, { type: 'json' }))))
      .filter(Boolean)
      .map((s) => ({ name: s.name, phone: mask(s.phone), email: s.email, consent: s.consent, source: s.source, at: s.at, client: clients.find((c) => c.phone === s.phone)?.slug ?? null }));
    return json({
      settings: {
        twilio: twilioConfigured(),
        ai: aiConfigured(),
        dryRun: process.env.DRY_RUN === 'true',
        paused: process.env.PAUSED === 'true',
        owner: mask(process.env.OWNER_PHONE),
        deliveryReports: Boolean(publicBase()),
        requireSignup: process.env.REQUIRE_SIGNUP !== 'false',
      },
      clients: list,
      replies,
      signups,
    });
  }

  if (req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    const client = clients.find((c) => c.slug === body.slug);
    if (!client) return json({ error: `No client "${body.slug}"` }, 404);
    const ymd = isDate(body.date) ? body.date : localNow(new Date(), client.timezone).ymd;

    try {
      if (body.action === 'ai-preview') {
        if (!client.ai) return json({ error: 'This client has no ai block' }, 400);
        return json({ text: await writeMorningText(client, ymd) });
      }
      if (body.action === 'test') {
        const m = messagesForDate(client, ymd).find((x) => x.slot === body.slot);
        if (!m) return json({ error: 'No such message on that date' }, 404);
        const to = body.to === 'client' ? client.phone : process.env.OWNER_PHONE;
        if (!to) return json({ error: 'Set OWNER_PHONE to send tests to yourself' }, 400);
        const { body: text, note } = await bodyFor(client, { ...m, ymd });
        const msg = await sendSms({ to, body: body.to === 'client' ? text : `[TEST for ${client.name || client.slug}] ${text}` });
        return json({ ok: true, sid: msg.sid, text, note });
      }
    } catch (e) {
      return json({ error: e.message }, 502);
    }
    return json({ error: 'Unknown action' }, 400);
  }

  return json({ error: 'GET or POST' }, 405);
};

export const config = { path: '/api/admin' };
