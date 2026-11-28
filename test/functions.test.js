// Calls the real Netlify function handlers, against a local Blobs server and a fake Twilio.
// Runs from a temp copy of the project so it can use a test client file.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { signatureFor } from '../lib/twilio.js';
import { localNow } from '../lib/time.js';
import { startBlobs, startFakeTwilio } from './helpers.js';

const root = resolve(import.meta.dirname, '..');
let dir, blobs, twilio, fn, stores;
const PUBLIC = 'https://notify.example.com';
const CLIENT = '+15555550100';

before(async () => {
  blobs = await startBlobs();
  twilio = await startFakeTwilio();
  Object.assign(process.env, {
    TWILIO_ACCOUNT_SID: 'AC00000000000000000000000000000000',
    TWILIO_AUTH_TOKEN: 'secret-token',
    TWILIO_MESSAGING_SERVICE_SID: 'MG00000000000000000000000000000000',
    PUBLIC_URL: PUBLIC,
    OWNER_PHONE: '+15555550999',
    ADMIN_KEY: 'correct-horse-battery',
  });
  delete process.env.REQUIRE_SIGNUP; // default: on
  delete process.env.BRAND_PREFIX; // default: on

  dir = await mkdtemp(join(tmpdir(), 'notify-'));
  for (const p of ['lib', 'netlify', 'package.json']) await cp(join(root, p), join(dir, p), { recursive: true });
  await symlink(join(root, 'node_modules'), join(dir, 'node_modules'));
  await mkdir(join(dir, 'clients'));
  // One text due right now in Chicago, so the real scheduled function has something to send.
  const { minutes } = localNow(new Date(), 'America/Chicago');
  const now = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  await writeFile(
    join(dir, 'clients/index.js'),
    `export default [{ slug: 'jane', name: 'Jane', phone: '${CLIENT}', timezone: 'America/Chicago', site: 'https://jane.example.com',
       daily: [{ time: '${now}', text: 'Due now.' }] }];`,
  );
  fn = {};
  for (const name of ['tick', 'sms', 'sms-status', 'admin', 'join']) fn[name] = (await import(join(dir, `netlify/functions/${name}.mjs`))).default;
  stores = (await import(join(dir, 'lib/stores.js'))).openStores();
});
after(async () => {
  await twilio.stop();
  await blobs.stop();
});

function twilioPost(path, params, { sign = true } = {}) {
  const url = PUBLIC + path;
  const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
  if (sign) headers['X-Twilio-Signature'] = signatureFor(process.env.TWILIO_AUTH_TOKEN, url, params);
  return new Request(url, { method: 'POST', headers, body: new URLSearchParams(params) });
}
const admin = (method = 'GET', body, key = process.env.ADMIN_KEY) =>
  new Request(`${PUBLIC}/api/admin`, { method, headers: { 'x-admin-key': key, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
const joinReq = (body) =>
  new Request(`${PUBLIC}/api/join`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-nf-client-connection-ip': '203.0.113.7', 'user-agent': 'TestBrowser/1.0' }, body: JSON.stringify(body) });
const calls = () => twilio.calls.map((c) => [c.form.To, c.form.Body]);

let sentKey;

test('nothing is sent to a client who has not signed up', async () => {
  await fn.tick();
  assert.equal(twilio.calls.length, 0);
  const data = await (await fn.admin(admin())).json();
  assert.equal(data.clients[0].signup.state, 'not-signed-up');
  assert.equal(data.settings.requireSignup, true);
});

test('sign-up form: validation and the bot trap', async () => {
  assert.equal((await fn.join(joinReq({ name: '', phone: '5555550100', consent: true }))).status, 400);
  assert.equal((await fn.join(joinReq({ name: 'Jane', phone: '555-0100', consent: true }))).status, 400);
  assert.equal((await fn.join(joinReq({ name: 'Jane', phone: '(555) 555-0100', email: 'nope', consent: true }))).status, 400);
  const bot = await (await fn.join(joinReq({ name: 'Bot', phone: '5555550100', consent: true, website: 'spam.com' }))).json();
  assert.deepEqual(bot, { ok: true, consent: false });
  assert.equal((await stores.signups.list()).blobs.length, 0);
});

test('signing up without the box checked is saved but sends nothing', async () => {
  const out = await (await fn.join(joinReq({ name: 'Jane', phone: '(555) 555-0100', consent: false }))).json();
  assert.deepEqual(out, { ok: true, consent: false });
  assert.equal(twilio.calls.length, 0);
  const rec = await stores.signups.get('phone/15555550100', { type: 'json' });
  assert.equal(rec.consent, false);
  assert.equal(rec.consentText, null);
});

test('signing up with the box checked saves proof of consent and sends the confirmation', async () => {
  const out = await (await fn.join(joinReq({ name: 'Jane Doe', phone: '(555) 555-0100', email: 'jane@example.com', consent: true }))).json();
  assert.deepEqual(out, { ok: true, consent: true });
  assert.deepEqual(calls(), [[CLIENT, "1PercentSociety: You're signed up for daily coaching reminders. Up to 6 msgs/day. Msg & data rates may apply. Reply HELP for help, STOP to opt out."]]);

  const rec = await stores.signups.get('phone/15555550100', { type: 'json' });
  assert.equal(rec.phone, CLIENT);
  assert.equal(rec.consent, true);
  assert.match(rec.consentText, /^Yes, text me my daily coaching reminders from 1PercentSociety LLC/);
  assert.equal(rec.ip, '203.0.113.7');
  assert.equal(rec.userAgent, 'TestBrowser/1.0');
  assert.equal((await stores.signups.list({ prefix: 'log/' })).blobs.length, 2); // both submissions kept

  // Submitting again doesn't send a second confirmation.
  await fn.join(joinReq({ name: 'Jane Doe', phone: '5555550100', consent: true }));
  assert.equal(twilio.calls.length, 1);
});

test('once signed up, the scheduled function sends what is due, branded, with no second welcome', async () => {
  twilio.calls.length = 0;
  await fn.tick();
  await fn.tick(); // second run: nothing new
  assert.deepEqual(calls(), [[CLIENT, '1PercentSociety: Due now.']]);
  const form = twilio.calls[0].form;
  assert.equal(form.MessagingServiceSid, 'MG00000000000000000000000000000000');
  sentKey = new URL(form.StatusCallback).searchParams.get('k');
  assert.match(sentKey, /^jane\/\d{4}-\d{2}-\d{2}\/\d{4}-1$/);
});

test('delivery callbacks update the record and never go backwards', async () => {
  const path = `/api/sms-status?k=${encodeURIComponent(sentKey)}`;
  assert.equal((await fn['sms-status'](twilioPost(path, { MessageSid: 'SM1', MessageStatus: 'delivered' }, { sign: false }))).status, 403);
  assert.equal((await fn['sms-status'](twilioPost(path, { MessageSid: 'SM1', MessageStatus: 'delivered' }))).status, 200);
  await fn['sms-status'](twilioPost(path, { MessageSid: 'SM1', MessageStatus: 'sent' })); // late, out of order
  const res = await (await fn.admin(admin())).json();
  const m = res.clients[0].messages[0];
  assert.equal(m.status, 'sent');
  assert.equal(m.twilioStatus, 'delivered');
  assert.equal(res.clients[0].signup.state, 'signed-up');
});

test('undelivered with a carrier error shows the code', async () => {
  await stores.sent.setJSON('jane/2026-01-01/0730-1', { status: 'sent', twilioStatus: 'sent' });
  await fn['sms-status'](twilioPost(`/api/sms-status?k=${encodeURIComponent('jane/2026-01-01/0730-1')}`, { MessageStatus: 'undelivered', ErrorCode: '30034' }));
  const rec = await stores.sent.get('jane/2026-01-01/0730-1', { type: 'json' });
  assert.equal(rec.twilioStatus, 'undelivered');
  assert.equal(rec.errorCode, '30034');
});

test('replies are saved and forwarded; STOP and START are tracked; bad signatures are rejected', async () => {
  twilio.calls.length = 0;
  assert.equal((await fn.sms(twilioPost('/api/sms', { From: CLIENT, Body: 'done' }, { sign: false }))).status, 403);
  const res = await fn.sms(twilioPost('/api/sms', { From: CLIENT, Body: 'Done. Cooked it all.', MessageSid: 'SM9' }));
  assert.equal(res.status, 200);
  assert.match(await res.text(), /<Response><\/Response>/);

  await fn.sms(twilioPost('/api/sms', { From: CLIENT, Body: 'Stop', OptOutType: 'STOP' }));
  assert.ok(await stores.state.get('optout/15555550100', { type: 'json' }));
  let data = await (await fn.admin(admin())).json();
  assert.equal(data.clients[0].signup.state, 'opted-out');

  // Signing up on the web again doesn't lift Twilio's block; the page tells them to text START.
  const again = await (await fn.join(joinReq({ name: 'Jane', phone: '5555550100', consent: true }))).json();
  assert.equal(again.textStart, true);

  await fn.sms(twilioPost('/api/sms', { From: CLIENT, Body: 'START' }));
  assert.equal(await stores.state.get('optout/15555550100'), null);
  data = await (await fn.admin(admin())).json();
  assert.equal(data.clients[0].signup.state, 'signed-up');

  assert.deepEqual(calls(), [
    ['+15555550999', 'Jane: Done. Cooked it all.'],
    ['+15555550999', 'Jane [opted out]: Stop'],
    ['+15555550999', 'Jane [opted back in]: START'],
  ]);
  assert.equal(data.replies.length, 3);
  assert.ok(data.signups.length >= 3);
  assert.equal(data.signups[0].client, 'jane');
});

test('START from someone who never signed up on the web does not count as a sign-up', async () => {
  await fn.sms(twilioPost('/api/sms', { From: '+15555550777', Body: 'start' }));
  assert.equal(await stores.signups.get('phone/15555550777', { type: 'json' }), null);
});

test('admin: key required, and send-to-me test', async () => {
  assert.equal((await fn.admin(admin('GET', undefined, 'wrong'))).status, 401);
  const data = await (await fn.admin(admin())).json();
  assert.equal(data.settings.twilio, true);
  assert.equal(data.clients[0].phone, '+•••••••0100');
  assert.deepEqual(data.clients[0].problems, []);

  twilio.calls.length = 0;
  const slot = data.clients[0].messages[0].slot;
  const r = await (await fn.admin(admin('POST', { action: 'test', slug: 'jane', slot }))).json();
  assert.equal(r.ok, true);
  assert.deepEqual(calls(), [['+15555550999', '[TEST for Jane] 1PercentSociety: Due now.']]);
});
