// Business details used in texts and sign-up records. Omar's site (omar-site/) repeats
// these words, so if you change one here, change it there too and redeploy that site.

export const LEGAL_NAME = '1PercentSociety LLC';
export const CONTACT_EMAIL = 'ohmee8@gmail.com';
export const MAX_TEXTS_PER_DAY = 6;
/** The name every text starts with. BRAND in Netlify overrides it. */
const brand = () => process.env.BRAND || '1PercentSociety';

/**
 * Exact consent wording on /join, saved with every sign-up as proof of what the client agreed to.
 * It must match omar-site/join.html word for word (a test checks). If you change it, bump the version.
 */
export const CONSENT_VERSION = '2026-11-26';
export const CONSENT_TEXT =
  `Yes, text me my daily coaching reminders from ${LEGAL_NAME} at the mobile number above: meals, training, sleep and check-ins from my plan. ` +
  `Up to ${MAX_TEXTS_PER_DAY} msgs/day. Msg & data rates may apply. Reply HELP for help, STOP to opt out. ` +
  `Consent is not a condition of coaching. See our Privacy Policy and Terms.`;

/**
 * Every reminder starts with the business name ("1PercentSociety: ..."). Carriers expect texts
 * to say who they're from, and the registration's sample messages are written that way.
 * BRAND_PREFIX=off turns it off.
 */
export function withBrand(text) {
  if (process.env.BRAND_PREFIX === 'off' || !text || text.startsWith(brand())) return text;
  return `${brand()}: ${text}`;
}

/** First text a client gets, right after signing up (or before their first reminder). */
export function confirmationText() {
  return `${brand()}: You're signed up for daily coaching reminders. Up to ${MAX_TEXTS_PER_DAY} msgs/day. Msg & data rates may apply. Reply HELP for help, STOP to opt out.`;
}

/** Reply to HELP (paste into Twilio's Advanced Opt-Out settings; also used in the registration). */
export function helpText() {
  return `${brand()}: Daily coaching reminders. Help: ${CONTACT_EMAIL}. Up to ${MAX_TEXTS_PER_DAY} msgs/day. Msg & data rates may apply. Reply STOP to opt out.`;
}

export function optOutText() {
  return `${brand()}: You're unsubscribed and won't get more texts. Reply START to sign back up.`;
}

/** "+1 (240) 555-0100" style input -> "+12405550100", or null if it isn't a US mobile-length number. */
export function normalizeUsPhone(input) {
  const digits = String(input ?? '').replace(/\D/g, '');
  if (digits.length === 10 && /^[2-9]/.test(digits)) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1') && /^[2-9]/.test(digits[1])) return `+${digits}`;
  return null;
}

export const phoneKey = (e164) => String(e164).replace(/\D/g, '');
