import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { runTick } from '../lib/engine.js';
import { openStores } from '../lib/stores.js';
import { startBlobs, startFakeTwilio, client, chicago } from './helpers.js';

let blobs, twilio, stores;
before(async () => {
  blobs = await startBlobs();
  twilio = await startFakeTwilio();
  Object.assign(process.env, {
    TWILIO_ACCOUNT_SID: 'AC00000000000000000000000000000000',
    TWILIO_AUTH_TOKEN: 'secret-token',
    TWILIO_FROM: '+15555550199',
    PUBLIC_URL: 'https://notify.example.com',
    BRAND: 'Peak',
    BRAND_PREFIX: 'off',
    REQUIRE_SIGNUP: 'false',
  });
  stores = openStores();
});
after(async () => {
  await twilio.stop();
  await blobs.stop();
});
beforeEach(async () => {
  twilio.calls.length = 0;
  delete process.env.DRY_RUN;
  delete process.env.PAUSED;
  process.env.REQUIRE_SIGNUP = 'false';
  process.env.BRAND_PREFIX = 'off';
  for (const s of Object.values(stores)) await s.deleteAll();
});

const bodies = () => twilio.calls.map((c) => c.form.Body);

test('sends a due text once, with the welcome first, through the real Twilio API shape', async () => {
  const c = client();
  const r1 = await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:30') });
  assert.equal(r1.results[0].status, 'sent');
  assert.equal(twilio.calls.length, 2);
  assert.equal(bodies()[0], "Peak: You're signed up for daily coaching reminders. Up to 6 msgs/day. Msg & data rates may apply. Reply HELP for help, STOP to opt out.");
  assert.equal(bodies()[1], 'Up. Step at 7:40.');

  const call = twilio.calls[1];
  assert.equal(call.url, '/2010-04-01/Accounts/AC00000000000000000000000000000000/Messages.json');
  assert.equal(call.auth, 'Basic ' + Buffer.from('AC00000000000000000000000000000000:secret-token').toString('base64'));
  assert.equal(call.form.To, '+15555550100');
  assert.equal(call.form.From, '+15555550199');
  assert.equal(call.form.StatusCallback, 'https://notify.example.com/api/sms-status?k=jane%2F2026-11-17%2F0730-1');

  // Runs 15 and 30 minutes later: nothing new.
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:45') });
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '08:00') });
  assert.equal(twilio.calls.length, 2);

  const rec = await stores.sent.get('jane/2026-11-17/0730-1', { type: 'json' });
  assert.equal(rec.status, 'sent');
  assert.equal(rec.body, 'Up. Step at 7:40.');
  assert.match(rec.sid, /^SM/);
});

test('a run that starts while another is still sending does not double-send', async () => {
  // Netlify Blobs makes the claim atomic in production; the local test server checks-then-writes,
  // so stagger the runs slightly and make sending slow to exercise the claim-before-send logic.
  const c = client({ welcome: false });
  const sent = [];
  const slowSend = async (m) => {
    await new Promise((r) => setTimeout(r, 300));
    sent.push(m.body);
    return { sid: 'SM1', status: 'queued' };
  };
  const runs = [];
  for (let i = 0; i < 4; i++) {
    runs.push(runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:31'), send: slowSend }));
    await new Promise((r) => setTimeout(r, 60));
  }
  await Promise.all(runs);
  assert.deepEqual(sent, ['Up. Step at 7:40.']);
});

test('a failed send is retried on later runs, at most 3 times', async () => {
  const c = client({ welcome: false });
  twilio.failNext(5);
  for (const t of ['07:30', '07:45', '08:00', '08:15']) await runTick({ clients: [c], stores, now: chicago('2026-11-17', t) });
  assert.equal(twilio.calls.length, 3);
  const rec = await stores.sent.get('jane/2026-11-17/0730-1', { type: 'json' });
  assert.equal(rec.status, 'failed');
  assert.equal(rec.attempts, 3);
  assert.match(rec.error, /21211/);
});

test('a retry that succeeds is recorded as sent', async () => {
  const c = client({ welcome: false });
  twilio.failNext(1);
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:30') });
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:45') });
  const rec = await stores.sent.get('jane/2026-11-17/0730-1', { type: 'json' });
  assert.equal(rec.status, 'sent');
  assert.equal(rec.attempts, 2);
});

test('a run that was hours late does not send stale texts', async () => {
  await runTick({ clients: [client({ welcome: false })], stores, now: chicago('2026-11-17', '09:00') });
  assert.equal(twilio.calls.length, 0);
});

test('two texts at the same time both go out (kit day)', async () => {
  await runTick({ clients: [client({ welcome: false })], stores, now: chicago('2026-11-22', '07:30') });
  assert.deepEqual(bodies(), ['Up. Step at 7:40.', 'Kit first.']);
});

test('dry run sends nothing and does not block the real send later', async () => {
  const c = client();
  process.env.DRY_RUN = 'true';
  const r = await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:30') });
  assert.equal(r.results[0].status, 'dry-run');
  assert.equal(twilio.calls.length, 0);
  delete process.env.DRY_RUN;
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:35') });
  assert.equal(twilio.calls.length, 2); // welcome + text
});

test('paused sends nothing', async () => {
  process.env.PAUSED = 'true';
  const r = await runTick({ clients: [client()], stores, now: chicago('2026-11-17', '07:30') });
  assert.ok(r.paused);
  assert.equal(twilio.calls.length, 0);
});

test('a client with a placeholder phone is skipped, others still get theirs', async () => {
  const good = client({ welcome: false });
  const bad = client({ slug: 'unfinished', phone: '+1XXXXXXXXXX', welcome: false });
  await runTick({ clients: [bad, good], stores, now: chicago('2026-11-17', '07:30') });
  assert.equal(twilio.calls.length, 1);
  assert.equal(twilio.calls[0].form.To, '+15555550100');
});

test('each client gets texts at their own local time', async () => {
  const ny = client({ slug: 'ny', phone: '+15555550111', timezone: 'America/New_York', welcome: false });
  const chi = client({ welcome: false });
  // 7:30 Eastern = 6:30 Central: only the New York client is due
  await runTick({ clients: [ny, chi], stores, now: chicago('2026-11-17', '06:30') });
  assert.deepEqual(twilio.calls.map((c) => c.form.To), ['+15555550111']);
});

test('AI morning text: uses Claude, falls back when Claude fails', async () => {
  const c = client({ welcome: false, daily: [], dates: {}, ai: { time: '07:00', fallback: 'Plan: {site}' } });
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:00'), writeAi: async () => 'Cook at 3:30. Step at 7:40.' });
  await runTick({ clients: [c], stores, now: chicago('2026-11-18', '07:00'), writeAi: async () => { throw new Error('timeout'); } });
  assert.deepEqual(bodies(), ['Cook at 3:30. Step at 7:40.', 'Plan: https://jane.example.com']);
  const rec = await stores.sent.get('jane/2026-11-18/0700-ai', { type: 'json' });
  assert.match(rec.note, /AI failed, sent fallback: timeout/);
});

test('with REQUIRE_SIGNUP on, only clients who signed up and checked the box get texts', async () => {
  process.env.REQUIRE_SIGNUP = 'true';
  const c = client({ welcome: false });
  const r = await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:30') });
  assert.deepEqual(r.results, [{ key: 'jane/2026-11-17/0730-1', skipped: 'not-signed-up' }]);

  await stores.signups.setJSON('phone/15555550100', { phone: '+15555550100', consent: false, at: 'x' });
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:35') });
  assert.equal(twilio.calls.length, 0);

  await stores.signups.setJSON('phone/15555550100', { phone: '+15555550100', consent: true, at: 'x' });
  await runTick({ clients: [c], stores, now: chicago('2026-11-17', '07:40') });
  assert.deepEqual(bodies(), ['Up. Step at 7:40.']);
});

test('a client who replied STOP is skipped even with REQUIRE_SIGNUP off', async () => {
  await stores.state.setJSON('optout/15555550100', { at: 'x' });
  const r = await runTick({ clients: [client({ welcome: false })], stores, now: chicago('2026-11-17', '07:30') });
  assert.equal(r.results[0].skipped, 'opted-out');
  assert.equal(twilio.calls.length, 0);
});

test('someone already welcomed at sign-up does not get a second welcome', async () => {
  await stores.state.setJSON('welcomed/15555550100', { by: 'signup' });
  await runTick({ clients: [client()], stores, now: chicago('2026-11-17', '07:30') });
  assert.deepEqual(bodies(), ['Up. Step at 7:40.']);
});

test('every text starts with the business name unless BRAND_PREFIX=off', async () => {
  delete process.env.BRAND_PREFIX;
  await runTick({ clients: [client({ welcome: false })], stores, now: chicago('2026-11-17', '07:30') });
  assert.deepEqual(bodies(), ['Peak: Up. Step at 7:40.']);
});
