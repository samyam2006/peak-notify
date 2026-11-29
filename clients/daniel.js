// Daniel (courageous-torrone site, not Daniel Guzman). Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Eastern time. College student, lives with his mom. Campus Mon to Thu, lifts Mon/Wed/Fri at the campus gym,
// the bar at home Tue/Thu, Bible study Wed 6 to 9, hoops Fri. Lights out 11.
// Overnight desk shift Fri and Sat nights, midnight to 8 AM. Church Sunday 10 AM straight from the shift.
// Has an inhaler. Times after midnight are on the next calendar day here.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'daniel',
  name: 'Daniel',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://courageous-torrone-abcdef.netlify.app/daniel/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '07:30',
      days: 'mon,tue,wed,thu',
      text: [
        'Good morning, {name}. Standing when the alarm stops. Half a liter of water with salt, then ten minutes at the window.',
        '{name}, up and moving. Water with salt, the window, then four eggs, a banana and whole milk.',
      ],
    },
    {
      time: '12:25',
      days: 'mon,tue,wed',
      text: 'The box at 12:30, sitting down at the cafeteria. Ground beef and rice. Eat all of it.',
    },
    {
      time: '13:25',
      days: 'thu',
      text: 'The box at 1:30, sitting down at the cafeteria. Ground beef and rice. Eat all of it.',
    },
    { time: '14:15', days: 'mon', text: 'Upper A at 2:20: chest, shoulders, arms, the bench ladder. Yogurt, honey and a banana within 15 minutes after.' },
    { time: '14:15', days: 'wed', text: 'Legs and core at 2:20 at the campus gym. Sixty minutes, full effort. Inhaler in the bag.' },
    { time: '17:25', days: 'tue', text: 'The bar at home at 5:30, {name}. Twenty minutes: the door bar and the 20s. Short and sharp.' },
    { time: '17:25', days: 'thu', text: 'Push and core at home at 5:30. Twenty minutes. Then the family plate at 6.' },
    {
      time: '18:55',
      days: 'mon,tue,thu',
      text: [
        "7:00 is when the hunger hits and DoorDash opens. You've eaten the family plate. Water, then the block.",
        '{name}, the 7 o\'clock test. Skip the app, drink water, and start the block. That choice is the plan working.',
      ],
    },
    {
      time: '17:25',
      days: 'wed',
      text: 'Bible study at 6. Be in the room for all three hours, phone in the pocket.',
    },
    {
      time: '21:40',
      days: 'mon,tue,thu',
      text: 'Last call at 9:45: whole milk, two dates, magnesium. Phone in the closet room at 10:30, lights out 11.',
    },
    {
      time: '21:25',
      days: 'wed',
      text: 'Last call at 9:30: whole milk, two dates, magnesium. Phone in the closet room at 10:30, lights out 11.',
    },
    {
      time: '22:25',
      days: 'sun',
      text: 'Phone in the closet room, {name}. Lights out 10:30. Campus tomorrow, so rest up.',
    },

    // Friday into the weekend shifts.
    {
      time: '08:00',
      days: 'fri',
      text: 'Good morning, {name}. Water with salt, the window, breakfast. Upper B at 11, then hoops.',
    },
    {
      time: '10:55',
      days: 'fri',
      text: 'Upper B at 11, the pull, before hoops. Water at every game break, and the inhaler stays in the bag.',
    },
    {
      time: '20:10',
      days: 'fri',
      text: 'Nap before the shift at 8:15: two hours, phone in the closet room, alarm across the room.',
    },
    {
      time: '23:05',
      days: 'fri,sat',
      text: 'Leave for the site at 11:10. The cooler: one box, four boiled eggs, two pieces of fruit. Bottle full.',
    },
    {
      time: '04:55',
      days: 'sat,sun',
      text: 'This is the 5 AM wall, {name}. Stand up and walk for two minutes. Light work until 8. You are almost through.',
    },
    {
      time: '07:55',
      days: 'sat',
      text: 'Clock out. Sunglasses on for the bus so your body knows the night is over. Lights out by 9:30.',
    },
    {
      time: '16:00',
      days: 'sat',
      text: 'Up, {name}. Water with salt and get outside for the last light before 5. Breakfast at 4:30, a real one.',
    },
    {
      time: '07:55',
      days: 'sun',
      text: 'Clock out and head to church. Good work on the shift. Lights out by 2 after the plate.',
    },
    {
      time: '17:00',
      days: 'sun',
      text: 'Up, {name}. Water and fresh air. Family plate at 5:30, then the Sunday reset at 6:30 and your check-in to Omar.',
    },
  ],

  dates: {},
};
