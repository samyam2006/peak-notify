// Checks every real client file, so a wording or schedule edit can't quietly break the rules
// the consent text promises (up to 6 texts a day) or cost extra (more than one SMS per text).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import clients from '../clients/index.js';
import { checkClient, messagesForDate } from '../lib/schedule.js';
import { renderMessage, segments } from '../lib/render.js';
import { withBrand, MAX_TEXTS_PER_DAY } from '../lib/brand.js';
import { addDays } from '../lib/time.js';

const DAYS = 70; // ten weeks: covers rotations, holidays and one-off dates
const START = '2026-11-30';
const waitingForPhone = (p) => / phone "/.test(p);

test('every client file is valid apart from a missing phone number', () => {
  for (const c of clients) assert.deepEqual(checkClient(c).filter((p) => !waitingForPhone(p)), [], c.slug);
});

test('slugs are unique', () => {
  const slugs = clients.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test(`no client gets more than ${MAX_TEXTS_PER_DAY} texts on any day`, () => {
  for (const c of clients) {
    for (let i = 0; i < DAYS; i++) {
      const ymd = addDays(START, i);
      const n = messagesForDate(c, ymd).length;
      assert.ok(n <= MAX_TEXTS_PER_DAY, `${c.slug} gets ${n} texts on ${ymd}`);
    }
  }
});

test('every text is one plain SMS, in the house style', () => {
  for (const c of clients) {
    for (let i = 0; i < DAYS; i++) {
      const ymd = addDays(START, i);
      for (const m of messagesForDate(c, ymd)) {
        if (m.kind === 'ai') continue;
        const text = withBrand(renderMessage(m, c, ymd));
        const s = segments(text);
        const where = `${c.slug} ${ymd} ${m.time}: ${text}`;
        assert.equal(s.encoding, 'GSM-7', `not plain characters: ${where}`);
        assert.equal(s.count, 1, `more than one SMS: ${where}`);
        assert.ok(!/supper/i.test(text), `says supper: ${where}`);
        assert.ok(!/\{[a-z]+/.test(text), `unfilled placeholder: ${where}`);
      }
    }
  }
});
