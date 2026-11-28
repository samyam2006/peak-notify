// Twilio calls this when a client texts back. Point your number's
// "A message comes in" webhook at https://YOUR-SITE.netlify.app/api/sms
// Replies are saved and, if OWNER_PHONE is set, forwarded to you.

import clients from '../../clients/index.js';
import { openStores } from '../../lib/stores.js';
import { EMPTY_TWIML, readTwilioWebhook, sendSms } from '../../lib/twilio.js';
import { localNow } from '../../lib/time.js';
import { phoneKey } from '../../lib/brand.js';

const twiml = (status = 200) => new Response(EMPTY_TWIML, { status, headers: { 'Content-Type': 'text/xml' } });

export default async (req) => {
  if (req.method !== 'POST') return new Response('POST only', { status: 405 });
  const { ok, params } = await readTwilioWebhook(req);
  if (!ok) return new Response('Bad signature', { status: 403 });

  const from = params.From ?? '';
  const body = (params.Body ?? '').trim();
  const client = clients.find((c) => c.phone === from);
  const now = new Date();
  const { ymd } = localNow(now, client?.timezone || process.env.OWNER_TIMEZONE || 'America/New_York');

  // Twilio sends OptOutType on Messaging Services; match the keywords ourselves too.
  const word = body.toUpperCase();
  const keyword =
    params.OptOutType ||
    (/^(STOP|STOPALL|UNSUBSCRIBE|CANCEL|END|QUIT|REVOKE|OPTOUT)$/.test(word) ? 'STOP'
      : /^(START|YES|UNSTOP)$/.test(word) ? 'START'
      : /^(HELP|INFO)$/.test(word) ? 'HELP'
      : '');
  const record = { from, slug: client?.slug ?? null, name: client?.name ?? null, body, optOut: keyword || null, sid: params.MessageSid, at: now.toISOString() };
  const stores = openStores();
  await stores.replies.setJSON(`${ymd}/${now.getTime()}-${client?.slug ?? 'unknown'}`, record);

  const key = phoneKey(from);
  if (key && keyword === 'STOP') {
    await stores.state.setJSON(`optout/${key}`, { at: now.toISOString(), keyword: word });
  } else if (key && keyword === 'START') {
    // START undoes a STOP. It doesn't sign anyone up on its own: the registered opt-in is the
    // web form at /join, so someone who never signed up there still won't get reminders.
    await stores.state.delete(`optout/${key}`);
  }

  const owner = process.env.OWNER_PHONE;
  if (owner && from !== owner) {
    const who = client?.name || client?.slug || from;
    const tag = { STOP: ' [opted out]', START: ' [opted back in]', HELP: ' [asked for help]' }[keyword] ?? '';
    try {
      await sendSms({ to: owner, body: `${who}${tag}: ${body}`.slice(0, 600) });
    } catch (e) {
      console.error(`Couldn't forward reply: ${e.message}`);
    }
  }
  return twiml();
};

export const config = { path: '/api/sms' };
