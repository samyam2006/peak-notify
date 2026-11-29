// Malachi. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Central time, Tulsa. Night shift Sat, Sun, Mon and Tue nights: clock in 6:30 PM, clock out 5 AM. Up at 2:15 PM,
// lights out 6:15 AM. Off Wed, Thu, Fri: the build, then garage sessions at 12:30 AM (A push, B pull and legs, C arms)
// and 3 AM on the lane, his best hour. The group Thursday 7:30 PM. Store and prep Friday. Check-in Sunday at 4.
// Lab draw Wed Dec 2, fasted. Times after midnight are on the next calendar day here.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'malachi',
  name: 'Malachi',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://gregarious-belekoy-703166.netlify.app/malachi/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '14:15',
      days: 'daily',
      text: [
        'Good afternoon, {name}. Standing when the alarm stops. A big glass of water with Real Salt, then twenty minutes outside.',
        '{name}, 2:15 is your morning. Water with salt, get in the daylight, then breakfast and the floor five.',
      ],
    },

    // Shift nights: Sat, Sun, Mon, Tue.
    {
      time: '17:25',
      days: 'sat,mon,tue',
      text: 'The lobby hour at 5:30: the lobby bag first, then 45 minutes of focused work before you clock in.',
    },
    {
      time: '15:55',
      days: 'sun',
      text: 'Check-in at 4: ten minutes under Track, then send it to Omar on Telegram before you leave.',
    },
    {
      time: '21:25',
      days: 'sat,sun,mon,tue',
      text: 'Lunch at 9:30, container one: thirty minutes, sitting down. Refill the jug on the way back to the floor.',
    },
    {
      time: '01:10',
      days: 'sun,mon,tue,wed',
      text: 'The break at 1:15, container two. Eat all of it, {name}. Four hours to go.',
    },
    {
      time: '05:25',
      days: 'sun,mon,tue,wed',
      text: 'Clock out. Ride home, no gas station. The home plate, then curtains shut, fan on, earplugs in. Lights out 6:15.',
    },

    // Off days: Wed, Thu, Fri.
    { time: '16:40', days: 'wed', text: 'The build at 4:45: two hours on the lane at the computer, phone in the other room.' },
    { time: '15:55', days: 'thu', text: 'The build at 4: two hours on the lane, phone in the other room. The group at 7:30.' },
    { time: '19:25', days: 'thu', text: 'The group at 7:30, {name}. Go to talk to people. Water at Cane\'s.' },
    { time: '15:40', days: 'fri', text: 'The store at 3:45 with the list, then prep at 5:15: eight containers for the next four shifts.' },
    { time: '23:40', days: 'wed', text: 'Banana and honey at 11:45. Session A at 12:30 in the garage: push. Last set of every move to failure.' },
    { time: '23:40', days: 'thu', text: 'Banana and honey at 11:45. Session B at 12:30 in the garage: pull and legs.' },
    { time: '23:40', days: 'fri', text: 'Banana and honey at 11:45. Session C at 12:30 in the garage: arms and shoulders.' },
    {
      time: '02:55',
      days: 'thu,fri,sat',
      text: '3 AM, your best hour: ninety minutes on the lane, phone face down. Home plate at 4:45, lights out 6:15.',
    },
  ],

  dates: {
    '2026-12-02': [
      { time: '14:40', text: 'Lab day, {name}. Leave at 2:50 for DLO on 68th St. Fasted, water only, no morning stack. Breakfast right after.' },
    ],
  },
};
