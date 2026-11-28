// Works out which texts a client should get on a given day, and which are due right now.

import { addDays, isValidTimeZone, matchesDays, toMinutes } from './time.js';

/** Every message scheduled for a client on a local date, sorted by time. */
export function messagesForDate(client, ymd) {
  if (client.active === false) return [];
  if (client.start && ymd < client.start) return [];
  if (client.end && ymd > client.end) return [];
  if (client.skip?.includes(ymd)) return [];

  const list = [];
  for (const m of client.daily ?? []) {
    if (!matchesDays(m.days, ymd)) continue;
    if (m.from && ymd < m.from) continue;
    if (m.until && ymd > m.until) continue;
    if (m.except?.includes(ymd)) continue;
    list.push({ ...m, kind: 'daily' });
  }
  for (const m of client.dates?.[ymd] ?? []) list.push({ ...m, kind: 'date' });

  const ai = client.ai;
  if (ai && ai.enabled !== false && ai.time && matchesDays(ai.days, ymd) && !ai.except?.includes(ymd)) {
    list.push({ time: ai.time, kind: 'ai', fallback: ai.fallback });
  }

  // Stable sort by time, then give each a key that stays put when you edit the wording,
  // so fixing a typo after a text went out doesn't send it twice. Keys look like "0730-1".
  // (Plain letters/digits/dashes only: they end up in a URL path inside Netlify Blobs.)
  list.sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  const seen = {};
  for (const m of list) {
    const t = hhmm(m.time);
    seen[t] = (seen[t] ?? 0) + 1;
    m.slot = m.id ? String(m.id).replace(/[^a-z0-9-]/gi, '-') : m.kind === 'ai' ? `${t}-ai` : `${t}-${seen[t]}`;
  }
  return list;
}

/**
 * Messages that should go out at `minutes` past local midnight on `ymd`.
 * A message is due from its time until `catchupMinutes` later, which covers the
 * gap between scheduled runs (every 5 min) and late or skipped runs.
 * It also looks at yesterday so an 11:55 PM text isn't lost to a 12:05 AM run.
 */
export function dueMessages(client, ymd, minutes, catchupMinutes = 60) {
  const due = [];
  for (const [day, offset] of [
    [addDays(ymd, -1), 1440],
    [ymd, 0],
  ]) {
    for (const m of messagesForDate(client, day)) {
      const late = minutes + offset - toMinutes(m.time);
      if (late >= 0 && late < catchupMinutes) {
        due.push({ ...m, ymd: day, key: `${client.slug}/${day}/${m.slot}` });
      }
    }
  }
  return due;
}

function hhmm(t) {
  const mins = toMinutes(t);
  return `${String(Math.floor(mins / 60)).padStart(2, '0')}${String(mins % 60).padStart(2, '0')}`;
}

/** Returns a list of problems with a client file. Empty list means it's good to go. */
export function checkClient(c) {
  const problems = [];
  const who = c.slug || c.name || '(client)';
  const bad = (msg) => problems.push(`${who}: ${msg}`);

  if (!c.slug || !/^[a-z0-9-]+$/.test(c.slug)) bad('slug must be lowercase letters, numbers and dashes');
  if (!/^\+[1-9]\d{7,14}$/.test(c.phone ?? '')) bad(`phone "${c.phone}" isn't a full number yet (format: +12025550123)`);
  if (!isValidTimeZone(c.timezone)) bad(`timezone "${c.timezone}" isn't a real time zone (try "America/New_York")`);
  for (const k of ['start', 'end']) {
    if (c[k] && !/^\d{4}-\d{2}-\d{2}$/.test(c[k])) bad(`${k} must be YYYY-MM-DD`);
  }

  const checkMsg = (m, where) => {
    try {
      toMinutes(m.time);
    } catch (e) {
      bad(`${where}: ${e.message}`);
    }
    const texts = Array.isArray(m.text) ? m.text : [m.text];
    if (!texts.length || texts.some((t) => typeof t !== 'string' || !t.trim())) bad(`${where}: text is empty`);
    if (m.days && typeof m.days === 'string' && !['daily', 'weekdays', 'weekends'].includes(m.days)) {
      const parts = m.days.split(',').map((s) => s.trim().toLowerCase().slice(0, 3));
      if (parts.some((p) => !['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].includes(p))) bad(`${where}: days "${m.days}" not understood`);
    }
  };
  (c.daily ?? []).forEach((m, i) => checkMsg(m, `daily[${i}]`));
  for (const [d, list] of Object.entries(c.dates ?? {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) bad(`dates key "${d}" must be YYYY-MM-DD`);
    list.forEach((m, i) => checkMsg(m, `dates["${d}"][${i}]`));
  }
  if (c.ai && c.ai.enabled !== false) {
    try {
      toMinutes(c.ai.time);
    } catch (e) {
      bad(`ai: ${e.message}`);
    }
    if (!c.site) bad('ai needs a site URL to read the plan from');
  }
  return problems;
}
