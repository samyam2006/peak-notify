// Copy this file to clients/<their-name>.js, fill it in, then add one line to clients/index.js.
// Run `npm run check` before you deploy. It catches bad phone numbers, time zones and times.
//
// Omar's wording: plain and direct, no emojis. Call the evening meal "last meal", never "supper".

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
    { time: '07:00', days: 'daily', text: 'Up. Water before anything.' },
    { time: '17:30', days: 'mon,wed,fri', text: ['Gym at 6.', 'Gym at 6. Bag is by the door.'] },
  ],

  // One-off texts on specific dates (appointments, tests, deadlines).
  dates: {
    // '2026-11-22': [{ time: '08:00', text: 'Blood test today. Fasted.' }],
  },

  // Optional: Claude reads their site each morning and writes that day's text from it.
  // Needs ANTHROPIC_API_KEY in Netlify. fallback is sent if the site or Claude can't be reached.
  // ai: { time: '06:45', days: 'daily', notes: 'Push protein. Keep it blunt.', fallback: 'Open your plan: {site}' },

  // welcome: false, // skip the one-time "you're set up, reply STOP to opt out" text

  // Placeholders you can use in any text:
  // {name} {site} {weekday} {date} {week} {day} {until:2026-11-22} -> "in 6 days" / "tomorrow" / "today"
};
