// Turns a message from a client file into the exact text that gets sent.

import { daysBetween, shortDate, weekdayName } from './time.js';

/**
 * Program position from the client's start date. Day 1 of week 1 is the start date.
 * Returns null before the start date or if no start date is set.
 */
export function programDay(client, ymd) {
  if (!client.start) return null;
  const idx = daysBetween(client.start, ymd);
  if (idx < 0) return null;
  return { index: idx, week: Math.floor(idx / 7) + 1, day: (idx % 7) + 1 };
}

/** "today", "tomorrow", "in 6 days", or "" if the date has passed. */
function until(fromYmd, toYmd) {
  const n = daysBetween(fromYmd, toYmd);
  if (n < 0) return '';
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  return `in ${n} days`;
}

export function templateVars(client, ymd) {
  const pd = programDay(client, ymd);
  return {
    name: client.name ?? '',
    site: client.site ?? '',
    weekday: weekdayName(ymd),
    date: shortDate(ymd),
    week: pd ? String(pd.week) : '',
    day: pd ? String(pd.day) : '',
  };
}

/** Pick a variant when `text` is a list, so the same slot doesn't read identically every day. */
export function pickVariant(text, client, ymd) {
  if (!Array.isArray(text)) return text;
  const pd = programDay(client, ymd);
  const n = pd ? pd.index : daysBetween('2026-01-01', ymd);
  return text[((n % text.length) + text.length) % text.length];
}

/**
 * Fill {name} {site} {weekday} {date} {week} {day} and {until:YYYY-MM-DD}.
 * Unknown {tokens} are left alone so typos are visible in the preview.
 */
export function fill(text, client, ymd) {
  const vars = templateVars(client, ymd);
  return text
    .replace(/\{until:(\d{4}-\d{2}-\d{2})\}/g, (_, d) => until(ymd, d))
    .replace(/\{(\w+)\}/g, (all, k) => (k in vars ? vars[k] : all));
}

// --- SMS encoding ---------------------------------------------------------
// Plain GSM-7 text fits 160 characters in one SMS. One curly quote or em dash
// switches the whole message to UCS-2, which only fits 70, so the same text
// can cost 2-3x as much. sanitize() swaps the usual offenders for plain ones.

const GSM_BASIC =
  '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
const GSM_EXT = '^{}\\[~]|€\f';

export function sanitize(text) {
  return text
    .replace(/[‘’‚‛′]/g, "'")
    .replace(/[“”„″]/g, '"')
    .replace(/[‐-―−]/g, '-')
    .replace(/…/g, '...')
    .replace(/[   ]/g, ' ')
    .replace(/•/g, '-')
    .replace(/×/g, 'x')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

/** How many SMS segments Twilio will bill for this text. */
export function segments(text) {
  let gsm = true;
  let units = 0;
  for (const ch of text) {
    if (GSM_BASIC.includes(ch)) units += 1;
    else if (GSM_EXT.includes(ch)) units += 2;
    else {
      gsm = false;
      break;
    }
  }
  if (gsm) return { encoding: 'GSM-7', count: units <= 160 ? 1 : Math.ceil(units / 153) };
  const len = [...text].reduce((n, ch) => n + (ch.codePointAt(0) > 0xffff ? 2 : 1), 0);
  return { encoding: 'UCS-2', count: len <= 70 ? 1 : Math.ceil(len / 67) };
}

/** Final text for a scheduled (non-AI) message. */
export function renderMessage(msg, client, ymd) {
  return sanitize(fill(pickVariant(msg.text, client, ymd), client, ymd));
}
