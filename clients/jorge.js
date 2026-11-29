// Jorge. Built from his plan site's own day schedule (dayPlan, his default week), read Nov 28.
// Mountain time, El Paso. Gaining: 5'6", started 135. Lives with his mom, trains with his cousin at Anytime Fitness.
// Off Mon and Tue: up 6:30, train 10:30 (Upper A Mon, Lower Tue). Early shift Wed to Fri 5 AM to 2 PM: up 4:15,
// Upper B Wed at 3, the pump Thu 2:30. Weekend shift 8 to 5. Indoor soccer Mon 8 PM and Fri 8:45 PM.
// Class Tue 1 to 4 and Thu at 4 (school break Dec 12 to Jan 17). Sunday: weigh-in, tacos, check-in, group call 6 PM.
// His site lets him change each day's shift. These texts follow his default week.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'jorge',
  name: 'Jorge',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Denver',
  site: 'https://magenta-naiad-230f6b.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    // Off days, Mon and Tue.
    {
      time: '06:30',
      days: 'mon,tue',
      text: 'Good morning, {name}. Up at 6:30 even on a day off. Shilajit, push ups, then ten minutes outside, sunglasses off.',
    },
    { time: '09:45', days: 'mon', text: 'Pre gym drink at 9:50: pomegranate, honey, salt. Upper A at 10:30, the bench. Every set logged.' },
    { time: '09:45', days: 'tue', text: 'Pre gym drink at 9:50, {name}. Lower at 10:30, the knees day. Control every rep.' },
    {
      time: '11:55',
      days: 'mon,tue',
      text: 'Eggs and beef inside an hour of the last set: three eggs, the beef, a cup of rice. This is how you grow.',
    },
    { time: '12:55', days: 'tue', until: '2026-12-11', text: 'Class 1 to 4, phone in the bag. Yogurt, honey and berries are in your bag for 3:00.' },
    { time: '12:55', days: 'tue', from: '2027-01-18', text: 'Class 1 to 4, phone in the bag. Yogurt, honey and berries are in your bag for 3:00.' },
    { time: '18:55', days: 'mon', text: 'Banana and honey water an hour out. Shin guards in the bag. Game at 8, {name}.' },
    { time: '21:10', days: 'mon', text: 'Home: two cups of milk, honey, a banana and magnesium. Ice the shins. Lights out 10.' },
    { time: '20:35', days: 'tue,wed,thu', text: 'Milk and honey with magnesium. Lights out 8:45 for the 4:15 alarm.' },

    // Early shift, Wed to Fri.
    {
      time: '04:15',
      days: 'wed,thu,fri',
      text: [
        '4:15, {name}. Shilajit, push ups, the cup: milk, banana, honey. Out the door at 4:45 with the jug salted.',
        'Up at 4:15. Push ups first, then the cup. Early starts are where discipline is built.',
      ],
    },
    {
      time: '06:55',
      days: 'wed,thu,fri',
      text: 'First break at 7: fifteen minutes outside, sunglasses off, face the sky. Lunch at home at 9:30.',
    },
    { time: '13:55', days: 'wed', text: 'Off the clock. Ten minutes of sun, the pre gym drink, then Upper B at 3: the arms.' },
    { time: '13:55', days: 'thu', text: "Off the clock. The pump at 2:30, 40 minutes. Then your mom's plate and class at 4." },
    { time: '13:55', days: 'fri', text: 'Off the clock. Rest before the game: a twenty minute nap if you need it, roll the calves.' },
    { time: '19:40', days: 'fri', text: 'Banana and honey water now. Shin guards in the bag. Game at 8:45.' },
    { time: '22:00', days: 'fri', text: 'Recovery: two cups of milk, honey, a banana, magnesium. Ice the shins. Lights out 10:45.' },

    // Weekend shift, 8 to 5.
    { time: '07:00', days: 'sat', text: 'Good morning, {name}. Shilajit and push ups, then the eggs. Shift at 8.' },
    { time: '07:00', days: 'sun', text: 'Weigh in first: after the bathroom, before water, then the waist at the belly button. Shift at 8.' },
    {
      time: '12:25',
      days: 'weekends',
      text: 'Lunch at home at 12:30: three eggs, the beef, a cup of rice. Twenty minutes sitting down.',
    },
    { time: '17:25', days: 'sun', text: 'Sunday tacos with the family, then send your check-in to Omar before the 6:00 group call.' },
    { time: '21:40', days: 'sat', text: 'Milk and honey at 9:45 with magnesium. Lights out 10:30.' },
    { time: '21:10', days: 'sun', text: 'Milk and honey at 9:15 with magnesium. Lights out 10. Up at 6:30 tomorrow.' },
  ],

  dates: {},
};
