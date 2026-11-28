// Optional: a fresh morning text written by Claude from the client's own plan site.
// Turn it on per client with `ai: { time: "07:00" }`. Needs ANTHROPIC_API_KEY.

import { programDay, sanitize } from './render.js';
import { shortDate, weekdayName } from './time.js';

const MAX_SITE_CHARS = 120_000;
const MAX_SMS_CHARS = 300; // leaves room for the "1PercentSociety: " prefix

export function aiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

/** Fetch a plan site and boil it down to text. Script contents are kept on purpose: plan data often lives there. */
export async function fetchPlanText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'peak-notify/1.0' } });
  if (!res.ok) throw new Error(`Couldn't read ${url} (${res.status})`);
  const html = await res.text();
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?(script|noscript)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .slice(0, MAX_SITE_CHARS);
}

const SYSTEM = `You write the one text message a coach's system sends a client in the morning. You get the source of the client's personal plan website and today's date.

Write today's text:
- Plain text, under 260 characters. Don't put the business name at the start; it's added automatically. No emojis, hashtags, links, greeting or sign-off.
- Lead with what matters most today. Name one to three specific actions, with times when the plan gives them.
- Tone: professional and motivational, like a confident coach. Clear, complete sentences, second person. Use the client's first name when it fits. No emojis or slang. Call the evening meal "last meal", never "supper".
- Only say what the plan says. Don't invent numbers, foods, doses, or medical advice.
- If the plan has nothing specific for today, give the one habit it leans on most.

Reply with the text message only.`;

export async function writeMorningText(client, ymd) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error('ANTHROPIC_API_KEY is not set');
  const plan = await fetchPlanText(client.ai.planUrl || client.site);
  const pd = programDay(client, ymd);
  const intro = [
    `Today is ${weekdayName(ymd)}, ${shortDate(ymd)} (${ymd}), time zone ${client.timezone}.`,
    client.name ? `The client's first name is ${String(client.name).split(' ')[0]}.` : '',
    pd ? `It's week ${pd.week}, day ${pd.day} of the plan, which started ${client.start}.` : '',
    client.ai.notes ? `Coach's notes: ${client.ai.notes}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const base = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').replace(/\/$/, '');
  const res = await fetch(`${base}/v1/messages`, {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: client.ai.model || process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      max_tokens: 400,
      system: SYSTEM,
      messages: [{ role: 'user', content: `${intro}\n\n<plan>\n${plan}\n</plan>` }],
    }),
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${data.error?.message ?? 'request failed'}`);
  const text = sanitize((data.content ?? []).filter((b) => b.type === 'text').map((b) => b.text).join('').trim());
  if (!text) throw new Error('Anthropic returned an empty message');
  return clip(text);
}

/** Keep it to a couple of SMS segments, cutting at a sentence end when possible. */
function clip(text) {
  if (text.length <= MAX_SMS_CHARS) return text;
  const cut = text.slice(0, MAX_SMS_CHARS);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('.\n'));
  return end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, '') + '...';
}
