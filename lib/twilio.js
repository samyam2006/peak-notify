// Minimal Twilio client: send an SMS and check that webhooks really came from Twilio.
// Uses the REST API directly, so there's no SDK to bundle.

import { createHmac, timingSafeEqual } from 'node:crypto';

const env = (k) => process.env[k];

export function twilioConfigured() {
  return Boolean(env('TWILIO_ACCOUNT_SID') && env('TWILIO_AUTH_TOKEN') && (env('TWILIO_MESSAGING_SERVICE_SID') || env('TWILIO_FROM')));
}

/**
 * Send one SMS. Returns Twilio's message resource ({ sid, status, ... }).
 * statusCallback, if given, gets delivery updates (delivered / undelivered + error code).
 */
export async function sendSms({ to, body, statusCallback }) {
  const sid = env('TWILIO_ACCOUNT_SID');
  const token = env('TWILIO_AUTH_TOKEN');
  if (!sid || !token) throw new Error('TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN are not set');

  const params = new URLSearchParams({ To: to, Body: body });
  if (env('TWILIO_MESSAGING_SERVICE_SID')) params.set('MessagingServiceSid', env('TWILIO_MESSAGING_SERVICE_SID'));
  else if (env('TWILIO_FROM')) params.set('From', env('TWILIO_FROM'));
  else throw new Error('Set TWILIO_MESSAGING_SERVICE_SID or TWILIO_FROM');
  if (statusCallback) params.set('StatusCallback', statusCallback);

  const base = env('TWILIO_API_BASE') || 'https://api.twilio.com';
  const res = await fetch(`${base}/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
    signal: AbortSignal.timeout(10000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(`Twilio ${res.status}${data.code ? ` (error ${data.code})` : ''}: ${data.message ?? 'request failed'}`);
    err.code = data.code;
    throw err;
  }
  return data;
}

/**
 * Twilio signs every webhook: base64(HMAC-SHA1(authToken, fullUrl + sorted key/value pairs)).
 * https://www.twilio.com/docs/usage/webhooks/webhooks-security
 */
export function signatureFor(authToken, url, params) {
  const data = url + Object.keys(params).sort().map((k) => k + params[k]).join('');
  return createHmac('sha1', authToken).update(Buffer.from(data, 'utf-8')).digest('base64');
}

export function isValidSignature(authToken, url, params, signature) {
  if (!authToken || !signature) return false;
  const expected = Buffer.from(signatureFor(authToken, url, params));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/**
 * Read a Twilio webhook (form-encoded POST) and verify it.
 * The URL Twilio signed is the public one, so PUBLIC_URL wins over whatever
 * host the function sees internally.
 */
export async function readTwilioWebhook(req) {
  const text = await req.text();
  const params = Object.fromEntries(new URLSearchParams(text));
  const u = new URL(req.url);
  const publicBase = (env('PUBLIC_URL') || u.origin).replace(/\/$/, '');
  const url = publicBase + u.pathname + u.search;
  const ok =
    env('SKIP_TWILIO_SIGNATURE') === 'true' ||
    isValidSignature(env('TWILIO_AUTH_TOKEN'), url, params, req.headers.get('x-twilio-signature'));
  return { ok, params };
}

export const EMPTY_TWIML = '<?xml version="1.0" encoding="UTF-8"?><Response></Response>';
