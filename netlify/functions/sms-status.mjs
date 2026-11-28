// Twilio reports delivery here for every text we send (set automatically per message).
// This is how a carrier block (like error 30034, unregistered number) shows up on the admin page
// instead of failing silently.

import { openStores } from '../../lib/stores.js';
import { readTwilioWebhook } from '../../lib/twilio.js';

const RANK = { accepted: 0, queued: 1, sending: 2, sent: 3, delivered: 4, undelivered: 4, failed: 4, read: 5 };

export default async (req) => {
  if (req.method !== 'POST') return new Response('POST only', { status: 405 });
  const { ok, params } = await readTwilioWebhook(req);
  if (!ok) return new Response('Bad signature', { status: 403 });

  const key = new URL(req.url).searchParams.get('k');
  if (!key) return new Response('ok');
  const store = openStores().sent;
  const existing = await store.get(key, { type: 'json' });
  if (!existing) return new Response('ok');

  // Callbacks can arrive out of order; never move backwards (e.g. "sent" after "delivered").
  const next = params.MessageStatus;
  if ((RANK[next] ?? 0) < (RANK[existing.twilioStatus] ?? 0)) return new Response('ok');
  await store.setJSON(key, {
    ...existing,
    twilioStatus: next,
    errorCode: params.ErrorCode || existing.errorCode || null,
    deliveredAt: next === 'delivered' ? new Date().toISOString() : existing.deliveredAt ?? null,
  });
  return new Response('ok');
};

export const config = { path: '/api/sms-status' };
