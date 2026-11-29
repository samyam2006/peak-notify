// James. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. Up 8:30, eyes to the sky, prayer, water. The hunt (job search: two applications, ten DMs) every morning.
// School blocks at home Mon/Wed/Fri, campus Tue/Thu with the campus gym at 11:30. BC Fitness 8:30 PM Mon and Fri.
// Church, friends and family at 7. Lights out 12:30 (Tue/Thu 10:30).
// The site's weekend days repeat the weekday, so weekends only get the morning, the walk and the shutdown.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'james',
  name: 'James',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://subtle-rolypoly-ea7112.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '08:30',
      days: 'daily',
      text: [
        'Good morning, {name}. Outside for ten minutes, eyes to the sky. Then prayer and 20 oz of water with salt.',
        '{name}, up at 8:30. Sky first, then prayer, then water. A fixed start makes the whole day easier.',
      ],
    },
    {
      time: '09:10',
      days: 'mon,wed,fri',
      text: [
        'The hunt at 9:15, at the table, not the bed. Two applications sent and ten DMs before 11.',
        'Job hunt at 9:15, {name}. Two applications, ten DMs. Every one is a shot at the next opportunity.',
      ],
    },
    {
      time: '10:55',
      days: 'mon,wed,fri',
      text: 'Steak and eggs at 11: ten ounces, four eggs, the juice with creatine. Sit down for it.',
    },
    {
      time: '09:25',
      days: 'tue,thu',
      text: 'The hunt, campus version: 45 minutes, two applications, ten DMs. Steak and eggs packed for after the gym.',
    },
    {
      time: '11:25',
      days: 'tue,thu',
      text: 'Campus gym at 11:30: Lower A, the leg press day. Sixty minutes, then twenty on the incline.',
    },
    {
      time: '13:55',
      days: 'wed,sat,sun',
      text: 'Forty five minutes outside on foot in daylight, {name}. Half your steps for the day, done.',
    },
    {
      time: '19:40',
      days: 'mon,fri',
      text: 'Banana, honey and a pinch of salt now. BC Fitness at 8:30: Upper A, chest and back. Bring full effort.',
    },
    {
      time: '18:25',
      days: 'tue,thu',
      text: 'Thirty minutes on foot outside after class, then head home. The plate at 7:30.',
    },
    {
      time: '23:10',
      days: 'sun,mon,wed,fri,sat',
      text: [
        'Shut down at 11:15: shower, magnesium, blue blockers, five lines in the notebook. Lights out 12:30.',
        'Wind down, {name}. Five lines in the notebook, then the book, not the phone. Lights out 12:30.',
      ],
    },
    {
      time: '21:10',
      days: 'tue,thu',
      text: 'Shut down at 9:15: shower, magnesium, blue blockers. Lights out 10:30 after a long campus day.',
    },
  ],

  dates: {},
};
