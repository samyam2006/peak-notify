// Thanesh. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Toronto (America/Toronto). Airport shift Wed to Sun 2:00 to 10:30 PM; Saturday is the close, 4:30 PM to 1 AM.
// Off Mon and Tue, same 7:40 alarm. Buzzfit at 9:15 Mon/Tue/Thu/Fri, the hill or the bag Wed.
// Blocks on trading (demo) and detailing. Prep Monday, check-in Tuesday night. Lives with his family.
// Use this newer site, not the older copy on stellar-heliotrope.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'thanesh',
  name: 'Thanesh',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Toronto',
  site: 'https://bespoke-pudding-3008f1.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '07:40',
      days: 'wed,thu,fri,sat',
      text: [
        'Good morning, {name}. Alarm clock off, phone still downstairs. Water, then three eggs, the yogurt bowl and honey at 8.',
        '{name}, 7:40. Water first, breakfast at 8, creatine in the yogurt. Strong morning before the shift.',
      ],
    },
    {
      time: '07:40',
      days: 'mon,tue',
      text: 'Day off, same alarm, {name}. That consistency is the whole trick. Water, then breakfast at 8.',
    },
    { time: '10:10', days: 'sun', text: 'Good morning, {name}. Water, breakfast, then thirty minutes outside before the block.' },

    // Training.
    {
      time: '09:10',
      days: 'mon,tue,thu,fri',
      text: [
        'Buzzfit at 9:15: the long session, up to ninety minutes. Film the failure set.',
        'Buzzfit at 9:15, {name}. Push every set to its limit. The shake right after.',
      ],
    },
    { time: '09:10', days: 'wed', text: 'The hill or the bag at 9:15, twenty minutes. Then the wrists. Keep it sharp.' },
    { time: '08:20', days: 'sat', text: 'Thirty minutes outside at Centennial Park or around the lake. Daylight before the close tonight.' },

    // Off-day blocks.
    { time: '12:45', days: 'mon,tue', text: 'The block at 12:50: two hours of trading on demo, laptop open, phone downstairs.' },
    { time: '14:15', days: 'mon', text: 'Prep at 2:20: rice, beef, eggs, five shift meals in glass. One hour sets up the whole work week.' },
    { time: '18:55', days: 'tue', text: 'Check-in to Omar at 7, {name}. Two minutes under Track, then send it.' },

    // Shift days.
    {
      time: '12:40',
      days: 'wed,thu,fri,sun',
      text: 'The big plate at 12:45: beef or chicken, rice or potatoes. Cooler packed before you leave for the airport at 1:35.',
    },
    { time: '15:10', days: 'sat', text: 'The big plate at 3:15, then leave at 4:05 for the close. Cooler packed, ice packs in.' },
    {
      time: '18:35',
      days: 'wed,thu,fri,sun',
      text: "The shift meal at 6:40: beef and rice from the cooler, heated, sitting down. Not Tim's.",
    },
    { time: '21:05', days: 'sat', text: "The shift meal at 9:10, sitting down. Beef and rice from the cooler, not Tim's." },

    // Nights.
    {
      time: '23:05',
      days: 'mon,tue,wed,thu,fri,sun',
      text: 'Last call at 11:10: milk, honey, magnesium. Phone on the charger downstairs. Lights out 11:40.',
    },
    {
      time: '01:35',
      days: 'sun',
      text: 'Off the close, straight home. Milk, honey, magnesium, phone downstairs. Lights out 2:10.',
    },
  ],

  dates: {},
};
