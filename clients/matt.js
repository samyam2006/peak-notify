// Matt. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Central time. College student: class 8 or 9 AM, the dining hall, two 45 minute blocks a day on his brand (Shopify).
// Trains at Shirk at 3 every day. Bible study Tue, volleyball intramurals Tue and Thu 9 PM, family night Wed.
// Red light at 8, lights out 10 (10:45 on volleyball nights). Race on Dec 19.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'matt',
  name: 'Matt',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://earnest-chaja-1d76a9.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '06:00',
      days: 'daily',
      text: [
        'Good morning, {name}. First ring. Five seconds at the sun, salt water, then 16 oz of raw milk and a banana.',
        '{name}, 6:00 every day. Up, sun, salt water, raw milk. Small wins first, then go win the day.',
      ],
    },
    {
      time: '12:40',
      days: 'weekdays',
      text: 'Block one at 12:45: 45 minutes on the brand. Phone on do not disturb, Shopify open. Build it.',
    },
    {
      time: '14:35',
      days: 'daily',
      text: [
        'Pre workout in, walk to Shirk at 2:40. Train at 3: rest 2 to 3 minutes on the bar. Full effort.',
        'Shirk at 3, {name}. Audiobook on the walk, then 45 to 75 minutes of real work.',
      ],
    },
    {
      time: '17:25',
      days: 'mon,wed,thu,fri,sat,sun',
      text: 'Dinner at 5:30: steak or the blend, rice or potatoes in butter. Then the walk and block two at 6:30.',
    },
    {
      time: '16:55',
      days: 'tue',
      text: 'Bible study tonight, so block two moves to 5:00, before dinner. Get it done now, {name}.',
    },
    {
      time: '19:55',
      days: 'mon,wed,fri,sat,sun',
      text: 'Red light on at 8: glasses on, overhead off, lamp on. Magnesium. Journal and the chapter, lights out at 10.',
    },
    {
      time: '20:50',
      days: 'tue,thu',
      text: 'Volleyball at 9. Water bottle with you. In bed within 30 minutes of walking in, 10:45 is the hard stop.',
    },
  ],

  dates: {
    '2026-12-18': [{ time: '19:30', text: 'Race tomorrow, {name}. Lay out your gear tonight, eat your normal dinner, and lights out at 10.' }],
  },
};
