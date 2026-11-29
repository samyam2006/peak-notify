// Lorenzo. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// MELBOURNE, AUSTRALIA (Australia/Melbourne). Needs a +61 number, Twilio geo permissions for Australia,
// and the sign-up page only takes US numbers today. See README "International clients".
// Age 22, goal 80 kg. Up before the sun for Fajr, the neck, the sunrise walk. Gym at 7:30 Mon (A), Tue (B), Thu (C),
// Fri (D); the park Sat (E). Build blocks (Airtasker), the content hour, the boys and the beach in the afternoon.
// Jummah on Friday. Sunday: the halal butcher, the cook up, his mum, the reset (check-in to Omar).
// The 1% Society call is Monday at noon his time. Prayer times move through the year, so these texts don't state them.
// Meal texts stop the day before Ramadan (Feb 8, 2027); write his Ramadan schedule before then.
// Add his cell number (phone) and the texts start.

const BEFORE_RAMADAN = '2027-02-07';

export default {
  slug: 'lorenzo',
  name: 'Lorenzo',
  phone: '+61XXXXXXXXX',
  timezone: 'Australia/Melbourne',
  site: 'https://frolicking-semolina-3f2c8c.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '05:20',
      days: 'daily',
      text: [
        'Good morning, {name}. Up before the sun for Fajr. Then five minutes on the neck and the sunrise walk, phone at home.',
        '{name}, standing when the clock rings. Wudu, Fajr, then the first light on your face on the walk.',
      ],
    },
    { time: '07:10', days: 'mon', text: 'Leave for the gym at 7:15. Session A: the trap bar and the legs. Half a litre of water on the way.' },
    { time: '07:10', days: 'tue', text: 'Gym at 7:30, {name}. Session B: the bench and the back. Nothing in your ears but the drive.' },
    { time: '07:10', days: 'thu', text: 'Leave at 7:15. Session C: the squat pattern without the bar. Every set with intent.' },
    { time: '07:10', days: 'fri', text: 'Gym at 7:30. Session D: the pull and the press. Then the build block and Jummah.' },
    { time: '07:25', days: 'sat', text: 'The park, session E: the bars and the beach, before the heat. An hour, full effort.' },
    { time: '06:55', days: 'wed', text: 'Build block one at 7: ninety minutes at the table. Airtasker bids first, five of them.' },
    { time: '11:55', days: 'mon', text: 'The 1% Society call at 12, {name}. Camera on, notebook out.' },
    {
      time: '11:40',
      days: 'tue,wed,thu,sat',
      until: BEFORE_RAMADAN,
      text: 'Lunch at 11:45: 250 g of mince, raw weight, as patties or kafta in the cast iron, with rice.',
    },
    { time: '12:40', days: 'fri', text: 'Jummah today. Leave for the masjid by 12:45.' },
    {
      time: '17:40',
      days: 'mon,tue,wed,thu,fri,sat',
      until: BEFORE_RAMADAN,
      text: [
        'Dinner at 5:45, the second plate: 200 g of mince over rice, or the lamb chops. Content posted by 7:30.',
        'Second plate at 5:45, {name}. Protein first. Then the content hour: today\'s clip, posted by 7:30.',
      ],
    },
    { time: '07:10', days: 'sun', text: 'Madina and Terra Madre at 7:15: the halal butcher first, then the store. The cook up at 8:30.' },
    { time: '17:20', days: 'sun', text: 'See your mum this evening, {name}. Then the Sunday reset at 6:30: check-in to Omar on Telegram.' },
    {
      time: '21:05',
      days: 'daily',
      text: 'Phone on the kitchen bench, the lamp on, the book. Isha, then lights out. Up before the sun again tomorrow.',
    },
  ],

  dates: {},
};
