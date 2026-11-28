// Time helpers. Everything is computed in each client's own time zone,
// so a client in Chicago gets their 7:30 text at 7:30 Chicago time.

const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Local date (YYYY-MM-DD) and minutes since local midnight for an instant in a time zone. */
export function localNow(instant, timeZone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const p = Object.fromEntries(fmt.formatToParts(instant).map((x) => [x.type, x.value]));
  const hour = Number(p.hour) % 24;
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: hour * 60 + Number(p.minute) };
}

function toUTC(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(ymd, n) {
  return new Date(toUTC(ymd) + n * 86400000).toISOString().slice(0, 10);
}

/** Whole days from a to b (b - a). */
export function daysBetween(a, b) {
  return Math.round((toUTC(b) - toUTC(a)) / 86400000);
}

export function weekdayKey(ymd) {
  return WEEKDAYS[new Date(toUTC(ymd)).getUTCDay()];
}

export function weekdayName(ymd) {
  return WEEKDAY_NAMES[new Date(toUTC(ymd)).getUTCDay()];
}

/** "Nov 16" */
export function shortDate(ymd) {
  const d = new Date(toUTC(ymd));
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** "07:30" or "7:30" -> 450. Throws on anything else. */
export function toMinutes(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm).trim());
  if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) throw new Error(`Bad time "${hhmm}" (use 24-hour HH:MM, like "07:30" or "18:25")`);
  return Number(m[1]) * 60 + Number(m[2]);
}

/** 450 -> "7:30 AM" */
export function prettyTime(hhmm) {
  const mins = toMinutes(hhmm);
  const h = Math.floor(mins / 60);
  const m = String(mins % 60).padStart(2, '0');
  return `${((h + 11) % 12) + 1}:${m} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Does a `days` rule include this weekday? Accepts "daily", "weekdays", "weekends", "mon,wed,fri" or ["mon","wed"]. */
export function matchesDays(rule, ymd) {
  if (!rule || rule === 'daily') return true;
  const wd = weekdayKey(ymd);
  if (rule === 'weekdays') return !['sat', 'sun'].includes(wd);
  if (rule === 'weekends') return ['sat', 'sun'].includes(wd);
  const list = Array.isArray(rule) ? rule : String(rule).split(',');
  return list.map((s) => s.trim().toLowerCase().slice(0, 3)).includes(wd);
}

export function isValidTimeZone(tz) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}
