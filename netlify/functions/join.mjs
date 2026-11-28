// The sign-up form on Omar's site (omar-site/join.html) posts here, through its _redirects proxy. Every submission is saved with the exact consent wording,
// time, IP and browser, which is the proof of opt-in carriers can ask for.
// If they checked the box, they get the confirmation text right away (once live).

import { openStores } from '../../lib/stores.js';
import { sendSms, twilioConfigured } from '../../lib/twilio.js';
import { CONSENT_TEXT, CONSENT_VERSION, confirmationText, normalizeUsPhone, phoneKey } from '../../lib/brand.js';

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const type = req.headers.get('content-type') || '';
  const input = type.includes('application/json')
    ? await req.json().catch(() => ({}))
    : Object.fromEntries(new URLSearchParams(await req.text()));

  // Honeypot: a hidden field people never see. Bots fill it in.
  if (input.website) return json({ ok: true, consent: false });

  const name = String(input.name ?? '').trim().slice(0, 80);
  const phone = normalizeUsPhone(input.phone);
  const email = String(input.email ?? '').trim().slice(0, 120);
  const consent = input.consent === true || input.consent === 'on' || input.consent === 'true';

  if (!name) return json({ error: 'Please enter your name.' }, 400);
  if (!phone) return json({ error: 'Please enter a 10-digit US mobile number.' }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'That email doesn’t look right.' }, 400);

  const now = new Date();
  const key = phoneKey(phone);
  const record = {
    name,
    phone,
    email: email || null,
    consent,
    consentText: consent ? CONSENT_TEXT : null,
    consentVersion: CONSENT_VERSION,
    source: 'web form /join',
    at: now.toISOString(),
    // The form is proxied from Omar's site, so the visitor's address is the first one in x-forwarded-for.
    ip: (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-nf-client-connection-ip') || null,
    userAgent: (req.headers.get('user-agent') || '').slice(0, 300),
  };

  const stores = openStores();
  await stores.signups.setJSON(`log/${now.toISOString()}-${key}`, record);
  await stores.signups.setJSON(`phone/${key}`, record);

  if (!consent) return json({ ok: true, consent: false });

  // Someone who replied STOP is blocked by Twilio until they text START themselves,
  // so tell the page to show that instead of promising a confirmation text.
  const optedOut = await stores.state.get(`optout/${key}`, { type: 'json' });
  if (optedOut) return json({ ok: true, consent: true, textStart: true });

  const live = twilioConfigured() && process.env.DRY_RUN !== 'true' && process.env.PAUSED !== 'true';
  if (live) {
    const claim = await stores.state.setJSON(`welcomed/${key}`, { at: now.toISOString(), by: 'signup' }, { onlyIfNew: true });
    if (claim.modified) {
      try {
        await sendSms({ to: phone, body: confirmationText() });
      } catch (e) {
        await stores.state.delete(`welcomed/${key}`);
        console.error(`Sign-up confirmation to ${key.slice(-4)} failed: ${e.message}`);
      }
    }
  } else {
    console.log(`[not live] sign-up confirmation not sent to ...${key.slice(-4)}`);
  }
  return json({ ok: true, consent: true });
};

export const config = { path: '/api/join' };
