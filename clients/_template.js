// Copy this file to clients/<their-name>.js, fill it in, then add one line to clients/index.js.
// Run `npm run check` before you deploy. It catches bad phone numbers, time zones and times.
//
// How the texts should sound (Omar's standard):
//   - Professional and motivational, like a confident coach. Complete sentences, never cute or poetic.
//   - Specific to this client: their times, their meals, their goal. Use {name}.
//   - No emojis, no slang. Call the evening meal "last meal", never "supper".
//   - Keep each under about 140 characters so it fits in one text with the "1PercentSociety: " prefix.

export default {
  slug: 'first-last', // lowercase-with-dashes, unique, never change it once texts have gone out
  name: 'First',
  phone: '+1XXXXXXXXXX', // must be +1 and 10 digits
  timezone: 'America/New_York', // THEIR time zone: America/Chicago, America/Denver, America/Los_Angeles...
  site: 'https://their-plan.netlify.app',
  start: '2026-11-16', // day 1 of their plan; texts start this day, and {week}/{day} count from here
  end: null, // last day, or null to keep going
  active: true, // false pauses just this client
  skip: [], // dates with no texts at all, e.g. ['2026-12-25']

  // Texts that repeat. time is 24-hour in THEIR time zone.
  // days: 'daily' | 'weekdays' | 'weekends' | 'mon,wed,fri' (default daily)
  // text can be a list; it rotates one per day so the same slot doesn't read the same every morning.
  // Optional per text: from / until (YYYY-MM-DD), except: ['YYYY-MM-DD', ...]
  daily: [
    { time: '07:00', days: 'daily', text: 'Good morning, {name}. Start with water and 10 minutes outside before anything else.' },
    { time: '17:30', days: 'mon,wed,fri', text: ['Training at 6:00, {name}. Bring full effort today.', 'Gym at 6:00. Your bag is packed. Go execute.'] },
  ],

  // One-off texts on specific dates (appointments, tests, deadlines).
  dates: {
    // '2026-12-05': [{ time: '07:30', text: 'Blood test this morning, {name}. Stay fasted until it is done.' }],
  },

  // Optional: Claude reads their site each morning and writes that day's text from it.
  // Needs ANTHROPIC_API_KEY in Netlify. fallback is sent if the site or Claude can't be reached.
  // ai: { time: '06:45', days: 'daily', notes: 'Prioritize protein and training.', fallback: 'Good morning, {name}. Check your plan and attack the day.' },

  // welcome: false, // skip the one-time "you're set up, reply STOP to opt out" text

  // Placeholders you can use in any text:
  // {name} {site} {weekday} {date} {week} {day} {until:2026-11-22} -> "in 6 days" / "tomorrow" / "today"
};
