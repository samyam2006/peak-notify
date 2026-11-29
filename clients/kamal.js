// Kamal. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Eastern time, Queens NY. Runs his own business (six clients, filming and editing). School Tue and Thu 8 to 1.
// Up 6. Work blocks Mon/Wed/Fri 7:30 to 3:30. Limitless at 4:30 Mon (A), Wed (B legs), Fri (C); Sat 9 AM athlete day.
// Thursday organ day at Dar Al Yemen. Desk closed 7:15, screens off 9, lights out 10.
// Sunday: long walk, the cook up, the week ahead, check-in at 5, group call 8 PM.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'kamal',
  name: 'Kamal',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://stirring-puppy-825d29.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '06:00',
      days: 'daily',
      text: [
        'Good morning, {name}. Up at 6. A tall glass of salt water before the chai, then the eggs.',
        '{name}, 6 AM. Salt water, the eggs in ghee, then fifteen minutes outside with no phone in your hand.',
      ],
    },

    // Work days.
    {
      time: '07:25',
      days: 'mon,wed,fri',
      text: [
        'Block one, 7:30 to 11:30, door closed. Spend it on the one thing that brings a client closer.',
        'Four hours of deep work starts at 7:30, {name}. The business grows in this block.',
      ],
    },
    { time: '16:05', days: 'mon', text: 'Drive to Limitless at 4:10, in the door at 4:30 before the crowd. Session A: chest and back, 17 sets.' },
    { time: '16:05', days: 'wed', text: 'Limitless at 4:30, {name}. Session B: legs, 16 sets. Every set logged.' },
    { time: '16:05', days: 'fri', text: 'Limitless at 4:30. Session C: shoulders, back and arms, 18 sets. Close the week strong.' },

    // School days.
    {
      time: '06:45',
      days: 'tue,thu',
      text: 'Pack the bag: the glass jar with skyr, cheese and fruit, the steel bottle full. Class at 8.',
    },
    { time: '13:55', days: 'tue', text: 'The shank at 2: lamb or goat off the bone, a cup of rice. Ten minute walk, then the block at 2:45.' },
    { time: '13:55', days: 'thu', text: 'Organ day: the lamb liver at Dar Al Yemen at 2. Ten minute walk, then the block at 2:45.' },

    {
      time: '19:10',
      days: 'weekdays',
      text: "Desk closed at 7:15. Laptop shut, tomorrow's three things on paper. Work done, {name}.",
    },

    // Weekend.
    {
      time: '08:35',
      days: 'sat',
      text: 'Drive to Limitless at 8:40. Session D, athlete day: jumps, hamstrings, glutes, sprints. About ninety minutes.',
    },
    {
      time: '12:55',
      days: 'sat',
      text: 'The afternoon is yours, {name}: family, the wedding errands, the park. The dinner plate at 6:30.',
    },
    {
      time: '07:05',
      days: 'sun',
      text: 'The long walk at 7:10: thirty to forty minutes in the park, no phone in your hand. The cook up at 8.',
    },
    {
      time: '12:25',
      days: 'sun',
      text: 'The week ahead at 12:30: twenty minutes with a pen, seven days, three things each.',
    },
    {
      time: '16:55',
      days: 'sun',
      text: 'Check-in at 5, send it to Omar on Telegram. Group call at 8 PM.',
    },

    {
      time: '20:55',
      days: 'daily',
      text: [
        'Screens off at 9, phone in the closet. Lights out at 10 in a cool, dark room.',
        'Last hour of the day, {name}: no screens. Lights out at 10 for a full eight hours.',
      ],
    },
  ],

  dates: {},
};
