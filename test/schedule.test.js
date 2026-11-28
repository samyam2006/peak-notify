import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localNow, matchesDays, toMinutes, prettyTime } from '../lib/time.js';
import { messagesForDate, dueMessages, checkClient } from '../lib/schedule.js';
import { fill, pickVariant, sanitize, segments, renderMessage } from '../lib/render.js';
import { client, chicago } from './helpers.js';

test('local time is computed in the client time zone', () => {
  // 7:10 PM Eastern on Nov 16 is 6:10 PM in Chicago
  const t = new Date('2026-11-16T19:10:00-05:00');
  assert.deepEqual(localNow(t, 'America/Chicago'), { ymd: '2026-11-16', minutes: 18 * 60 + 10 });
  assert.deepEqual(localNow(t, 'America/New_York'), { ymd: '2026-11-16', minutes: 19 * 60 + 10 });
  // Across the date line for LA: 1:30 AM UTC Nov 17 is still Nov 16 in LA
  assert.equal(localNow(new Date('2026-11-17T01:30:00Z'), 'America/Los_Angeles').ymd, '2026-11-16');
});

test('DST: 7:30 AM stays 7:30 AM on either side of a clock change', () => {
  // US DST starts Mar 14, 2027. 7:30 CST = 13:30Z before, 7:30 CDT = 12:30Z after.
  assert.equal(localNow(new Date('2027-03-13T13:30:00Z'), 'America/Chicago').minutes, 450);
  assert.equal(localNow(new Date('2027-03-15T12:30:00Z'), 'America/Chicago').minutes, 450);
});

test('day rules', () => {
  assert.ok(matchesDays('weekdays', '2026-11-16')); // Monday
  assert.ok(!matchesDays('weekdays', '2026-11-21')); // Saturday
  assert.ok(matchesDays('weekends', '2026-11-22'));
  assert.ok(matchesDays('mon,wed,fri', '2026-11-18'));
  assert.ok(matchesDays(['Monday', 'Thursday'], '2026-11-19'));
  assert.ok(!matchesDays('tue', '2026-11-16'));
  assert.equal(toMinutes('7:05'), 425);
  assert.equal(prettyTime('00:15'), '12:15 AM');
  assert.equal(prettyTime('12:00'), '12:00 PM');
  assert.throws(() => toMinutes('7pm'));
  assert.throws(() => toMinutes('24:00'));
});

test('messages for a day: weekdays, except, dated extras, start/end/skip', () => {
  const c = client();
  assert.deepEqual(messagesForDate(c, '2026-11-16').map((m) => m.time), ['07:30', '10:50', '23:55']);
  assert.deepEqual(messagesForDate(c, '2026-11-21').map((m) => m.time), ['07:30', '23:55']); // Saturday
  assert.deepEqual(messagesForDate(c, '2026-11-26').map((m) => m.time), ['07:30', '23:55']); // Thanksgiving except
  const kitDay = messagesForDate(c, '2026-11-22');
  assert.deepEqual(kitDay.map((m) => [m.time, m.slot]), [['07:30', '0730-1'], ['07:30', '0730-2'], ['23:55', '2355-1']]);
  assert.equal(messagesForDate(c, '2026-11-15').length, 0); // before start
  assert.equal(messagesForDate({ ...c, end: '2026-11-20' }, '2026-11-21').length, 0);
  assert.equal(messagesForDate({ ...c, skip: ['2026-11-18'] }, '2026-11-18').length, 0);
  assert.equal(messagesForDate({ ...c, active: false }, '2026-11-18').length, 0);
});

test('slot keys survive wording edits', () => {
  const a = messagesForDate(client(), '2026-11-17').map((m) => m.slot);
  const edited = client();
  edited.daily[0].text = 'Completely different wording';
  assert.deepEqual(messagesForDate(edited, '2026-11-17').map((m) => m.slot), a);
});

test('due window: on time, late within catch-up, not early, not stale', () => {
  const c = client();
  const due = (hhmm, catchup = 60) => dueMessages(c, '2026-11-17', toMinutes(hhmm), catchup).map((m) => m.time);
  assert.deepEqual(due('07:29'), []);
  assert.deepEqual(due('07:30'), ['07:30']);
  assert.deepEqual(due('07:45'), ['07:30']);
  assert.deepEqual(due('08:29'), ['07:30']);
  assert.deepEqual(due('08:30'), []);
  assert.deepEqual(due('11:00'), ['10:50']);
});

test("an 11:55 PM text isn't lost to a run just after midnight", () => {
  const due = dueMessages(client(), '2026-11-18', toMinutes('00:10'), 60);
  assert.deepEqual(due.map((m) => [m.ymd, m.time]), [['2026-11-17', '23:55']]);
  assert.equal(due[0].key, 'jane/2026-11-17/2355-1');
});

test('placeholders, countdowns and rotating variants', () => {
  const c = client();
  assert.equal(fill('{weekday} {date}, week {week} day {day}. Kit {until:2026-11-22}.', c, '2026-11-17'), 'Tuesday Nov 17, week 1 day 2. Kit in 5 days.');
  assert.equal(fill('Kit {until:2026-11-22}', c, '2026-11-21'), 'Kit tomorrow');
  assert.equal(fill('Kit {until:2026-11-22}', c, '2026-11-22'), 'Kit today');
  assert.equal(fill('{typo} stays', c, '2026-11-17'), '{typo} stays');
  assert.equal(fill('Week {week}', c, '2026-11-23'), 'Week 2');
  const v = ['a', 'b', 'c'];
  assert.deepEqual(['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19'].map((d) => pickVariant(v, c, d)), ['a', 'b', 'c', 'a']);
});

test('smart punctuation is flattened so texts stay cheap', () => {
  assert.equal(sanitize('It’s 7:40 — “no glasses”…'), 'It\'s 7:40 - "no glasses"...');
  assert.deepEqual(segments('x'.repeat(160)), { encoding: 'GSM-7', count: 1 });
  assert.deepEqual(segments('x'.repeat(161)), { encoding: 'GSM-7', count: 2 });
  assert.deepEqual(segments('[' + 'x'.repeat(159)), { encoding: 'GSM-7', count: 2 }); // [ counts double
  assert.deepEqual(segments('Go 💪'), { encoding: 'UCS-2', count: 1 });
  assert.deepEqual(segments('💪' + 'x'.repeat(70)), { encoding: 'UCS-2', count: 2 });
  assert.equal(renderMessage({ text: 'Supper’s at 6:30 — all of it.' }, client(), '2026-11-17'), "Supper's at 6:30 - all of it.");
});

test('client file checks', () => {
  assert.deepEqual(checkClient(client()), []);
  const bad = checkClient(client({ phone: '+1XXXXXXXXXX', timezone: 'Central', daily: [{ time: '7pm', text: '' }], dates: { 'Nov 22': [] } }));
  assert.equal(bad.length, 5, bad.join('\n'));
  assert.equal(checkClient(client({ ai: { time: '07:00' }, site: '' })).length, 1);
});

test('the real client files load and render', async () => {
  const { default: clients } = await import('../clients/index.js');
  for (const c of clients) {
    for (const d of ['2026-11-16', '2026-11-21', '2026-11-22']) {
      for (const m of messagesForDate(c, d)) {
        if (m.kind === 'ai') continue;
        const text = renderMessage(m, c, d);
        assert.ok(!/\{\w+(:[^}]*)?\}/.test(text), `unfilled placeholder in ${c.slug} ${d} ${m.time}: ${text}`);
        assert.equal(segments(text).encoding, 'GSM-7', `${c.slug} ${d} ${m.time} has a non-GSM character`);
      }
    }
  }
  assert.ok(chicago('2026-11-16', '07:30') instanceof Date);
});

test('US phone numbers are normalized; junk is rejected', async () => {
  const { normalizeUsPhone } = await import('../lib/brand.js');
  assert.equal(normalizeUsPhone('(240) 338-7762'), '+12403387762');
  assert.equal(normalizeUsPhone('1-240-338-7762'), '+12403387762');
  assert.equal(normalizeUsPhone('+1 240 338 7762'), '+12403387762');
  assert.equal(normalizeUsPhone('338-7762'), null);
  assert.equal(normalizeUsPhone('(040) 338-7762'), null);
  assert.equal(normalizeUsPhone('44 20 7946 0958'), null);
});

test('the consent wording on the sign-up page is exactly what gets saved with each sign-up', async () => {
  const { readFile } = await import('node:fs/promises');
  const { CONSENT_TEXT, confirmationText, helpText, optOutText } = await import('../lib/brand.js');
  const html = await readFile(new URL('../omar-site/join.html', import.meta.url), 'utf8');
  const shown = /<span id="consent-text">([\s\S]*?)<\/span>/.exec(html)[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  assert.equal(shown, CONSENT_TEXT);
  assert.ok(!/<input[^>]*id="consent"[^>]*checked/.test(html), 'consent box must start unchecked');
  assert.match(html, /fetch\('\/api\/join'/);
  for (const t of [confirmationText(), helpText(), optOutText()]) {
    assert.equal(segments(t).count, 1, `over one SMS: ${t}`);
    assert.equal(segments(t).encoding, 'GSM-7');
  }
});

test("Omar's site has what the campaign reviewers check", async () => {
  const { readFile } = await import('node:fs/promises');
  const page = async (p) => (await readFile(new URL(`../omar-site/${p}`, import.meta.url), 'utf8')).replace(/&amp;/g, '&');
  const [home, join, privacy, terms, redirects] = await Promise.all(['index.html', 'join.html', 'privacy.html', 'terms.html', '_redirects'].map(page));
  for (const [name, html] of [['home', home], ['join', join], ['privacy', privacy], ['terms', terms]]) {
    assert.match(html, /1PercentSociety LLC/, name);
    assert.doesNotMatch(html, /1 Percent Society LLC/, `${name} still uses the unregistered spelling`);
    assert.match(html, /href="join\.html"/, `${name} links to the sign-up page`);
    assert.match(html, /href="privacy\.html"/, name);
    assert.match(html, /href="terms\.html"/, name);
  }
  for (const [name, html] of [['join', join], ['privacy', privacy], ['terms', terms]]) {
    assert.match(html, /up to 6 msgs\/day/i, name);
    assert.match(html, /(msg|message) (&|and) data rates may apply/i, name);
    assert.match(html, /STOP/, name);
    assert.match(html, /HELP/, name);
  }
  // Twilio's campaign form, word for word
  assert.match(privacy, /<h2>Privacy Policy<\/h2>/);
  assert.match(privacy, /We do not sell or share your SMS opt-in data or personal information with third parties for marketing purposes\./);
  assert.match(privacy, /No mobile information will be shared with third parties or affiliates for marketing or promotional purposes/);
  assert.match(privacy, /text messaging originator opt-in data and consent; this information will not be shared with any third parties/);
  assert.match(terms, /<title>Terms & Conditions/);
  assert.match(terms, /<h2>Terms & Conditions<\/h2>/);
  assert.match(terms, /<h3>SMS Terms<\/h3>/);
  assert.match(terms, /Message and data rates may apply/);
  assert.match(terms, /Carriers are not liable for delayed or undelivered messages/i);
  // Clean URLs and the proxy to the texting system
  for (const path of ['/join', '/privacy', '/terms']) assert.match(redirects, new RegExp(`^${path}\\s+${path}\\.html\\s+200$`, 'm'));
  assert.match(redirects, /^\/api\/join\s+https:\/\/[a-z0-9-]+\.netlify\.app\/api\/join\s+200$/m);
});
