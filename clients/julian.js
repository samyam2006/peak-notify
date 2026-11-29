// Julian. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Central time (Tomball area: Durabull gym up 249, Burroughs Park). Content creator: three drops of 10 a day.
// Up 8, outside first. Durabull 10:35 Mon/Tue/Wed/Fri/Sat plus the incline walk; Thu and Sun the long walk.
// Build blocks on his other businesses at 1:40 and 8:15. Dinner 7:30. The floor ten at 10, lights out 11, nine hours.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'julian',
  name: 'Julian',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://dashing-duckanoo-e20d42.netlify.app/julian/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '08:00',
      days: 'daily',
      text: [
        'Good morning, {name}. Up at 8, then outside with 16 oz of water and salt. Batch the first 10 at 8:15.',
        '{name}, outside first, then work. Record, edit and post the first 10 before breakfast at 9:15.',
      ],
    },
    {
      time: '10:20',
      days: 'mon',
      text: 'Durabull at 10:35: chest and shoulders. Shoulder work first. Mouthguard and band in the bag.',
    },
    {
      time: '10:20',
      days: 'tue,wed,fri,sat',
      text: [
        'Drive to Durabull at 10:25. Train at 10:35, then thirty minutes on the incline. Full effort.',
        'Durabull at 10:35, {name}. Sixty minutes of work, then the incline walk. Then the park plate in the sun.',
      ],
    },
    {
      time: '10:55',
      days: 'thu,sun',
      text: 'The long walk at 11: Burroughs Park, the 3.3 mile loop and some, ninety minutes. The park plate at the end.',
    },
    {
      time: '13:35',
      days: 'daily',
      text: 'The build block at 1:40: two 50 minute blocks on the other businesses. Phone on the stand, focus on.',
    },
    {
      time: '18:55',
      days: 'daily',
      text: 'Post the last 10 at 7, then dinner at 7:30: 8 oz of ribeye and the air fryer potatoes.',
    },
    {
      time: '21:55',
      days: 'daily',
      text: [
        'The floor ten at 10: doorway stretch, the band, couch stretch, hamstrings. Desktop off, lights out at 11.',
        'Work is done for today, {name}. Stretch, shower, blue light glasses. Lights out 11 for nine hours.',
      ],
    },
  ],

  dates: {},
};
