// Jason. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. Between jobs right now: the work block 8:30 to 11:30 runs like a shift (applications, calls, school).
// Up 6:30 with a sunrise walk, trains at 1 PM Mon/Tue/Thu/Sat, sunset walk 3:30, dinner 6:30, in bed 9:30.
// Sunday: up by 8, Stop + Shop, the prep at 1, check-in at 6, the group call at 7:30.
// If he starts a job (the site has WORK_START 6:30 AM to 4:30 PM ready), the mornings need to change.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'jason',
  name: 'Jason',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://glittery-creponne-497abe.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '06:30',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Good morning, {name}. Salt water and creatine, then thirty minutes of sunrise walk, no sunglasses.',
        "{name}, no job doesn't mean no alarm. Up, water, shoes on, out the door for the sunrise walk.",
      ],
    },
    {
      time: '08:25',
      days: 'weekdays',
      text: [
        'Work block 8:30 to 11:30, like a shift: applications, calls back, anything school. Treat it like the job you want.',
        'The work block starts at 8:30, {name}. Three focused hours. This is how the next job gets found.',
      ],
    },
    { time: '12:15', days: 'mon', text: 'Banana and honey water now, nothing solid after. Train at 1: Upper A, the heavy bench.' },
    { time: '12:15', days: 'tue,thu,sat', text: 'Banana and honey water at 12:20, nothing solid after. Train at 1. Bring the intensity.' },
    { time: '12:55', days: 'wed', text: 'The afternoon: calls to return, the library, the stretch. Anything but the couch, {name}.' },
    { time: '12:55', days: 'fri', text: 'The Clam Man at 1 for tonight\'s fish and oysters. Then the bowl at 2.' },
    {
      time: '15:25',
      days: 'mon,tue,wed,thu,fri,sat',
      text: 'Sunset walk at 3:30, thirty minutes before the light goes. Then dinner at 6:30, protein first.',
    },
    {
      time: '20:40',
      days: 'mon,tue,wed,thu,fri',
      text: 'Set up tomorrow at 8:45: container in the fridge, the bag, gym clothes by the door. Magnesium, phone to the kitchen. In bed 9:30.',
    },
    {
      time: '20:55',
      days: 'sat',
      text: "In bed at 9:30 if you're home, {name}. If you're out, 11 is the ceiling.",
    },

    // Sunday.
    { time: '08:00', days: 'sun', text: 'Sunday, {name}. Up by 8, water with salt, then thirty minutes outside before the plate.' },
    { time: '09:55', days: 'sun', text: 'Stop + Shop at 10 with the list. Eat before the prep at 1: two hours that set up the whole week.' },
    { time: '17:55', days: 'sun', text: 'Check-in at 6: weight, waist, sleep. Send it to Omar. Group call at 7:30, camera on.' },
    { time: '20:25', days: 'sun', text: "Magnesium, fill the organizer, Monday's container in the fridge. In bed 9:30." },
  ],

  dates: {},
};
