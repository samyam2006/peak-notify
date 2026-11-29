// Carlos. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Eastern time. School days: up 6:45, prayer first, walk to school, home 10:30, train at home at 11,
// Vivid (his detailing jobs) at 1, the 3:30 feed, the math at 4:40, the plate at 6, phone away 9:45, lights out 10:30.
// Sat: Coach Gene's hills at 8, Vivid door knocking 10 to 1, jobs after. Sun: easy run, Aldi, prep, the reset
// (check-in to Omar) at 7, the group call at 8.
// Use the newer site (this one), not the older copy on merry-yeot.
// Add his cell number (phone) and the texts start.

const NO_SCHOOL = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-28'];

export default {
  slug: 'carlos',
  name: 'Carlos',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://euphonious-bubblegum-2919ec.netlify.app/carlos/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '06:45',
      days: 'weekdays',
      except: NO_SCHOOL,
      text: [
        'Good morning, {name}. Prayer first, before the phone. Then the big glass of water with a pinch of salt.',
        '{name}, start the day right: prayer, the big glass of water, then the walk to school with the sun on your face.',
      ],
    },
    { time: '10:25', days: 'mon', text: 'Training at 11: Upper A, chest and shoulders. Broth, banana and two dates 30 minutes before the first set.' },
    { time: '10:25', days: 'tue', text: 'Training at 11: Lower A, legs and core. Fuel first: broth, banana, two dates. Then every rep with control.' },
    { time: '10:25', days: 'wed', text: 'Training at 11: Upper B, back and arms. Pull ups first, {name}. Broth, banana and two dates before you start.' },
    { time: '10:25', days: 'thu', text: 'Training at 11: Lower B, legs and core. Easy on the knee, hard on the effort.' },
    { time: '10:25', days: 'fri', text: 'Friday, full body, your format at 11. Five rounds, under twenty seconds between moves. Finish the week strong.' },
    {
      time: '15:25',
      days: 'weekdays',
      text: 'The 3:30: three eggs, measured peanut butter, an apple. Then the math at 4:40, 45 minutes, phone in the other room.',
    },
    {
      time: '17:55',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'The plate at 6, protein first: the beef or a steak, two eggs, the potatoes, the fruit.',
        'Dinner at 6, {name}. Protein first, then the rest. Fuel the work you put in today.',
      ],
    },
    {
      time: '21:40',
      days: 'daily',
      text: [
        "Phone on the charger across the room at 9:45. Write tomorrow's first three things in the notebook. Lights out 10:30.",
        'Screens off at 9:45, {name}. Notebook out, three things for tomorrow. Lights out 10:30 for a full night.',
      ],
    },

    // Weekends.
    {
      time: '07:30',
      days: 'weekends',
      text: 'Good morning, {name}. Prayer first, then the big glass of water. Out the door by 8.',
    },
    {
      time: '07:55',
      days: 'sat',
      text: "Coach Gene's hills at 8. Ten minutes easy to the hill, then the sprints. Give every one of them everything.",
    },
    {
      time: '09:55',
      days: 'sat',
      text: 'Vivid: knock 10 to 1. People are home on a Saturday. Show them the before and after. Every door builds the business.',
    },
    {
      time: '15:55',
      days: 'sat',
      text: "The shake with peanut butter at 4, {name}. You've been on your feet since 8. Refuel.",
    },
    {
      time: '07:55',
      days: 'sun',
      text: 'The easy run at 8, at a pace where you can talk the whole time. Then Aldi at 10 with the list, and prep.',
    },
    {
      time: '18:55',
      days: 'sun',
      text: 'The Sunday reset at 7: send your check-in to Omar on Telegram. Group call at 8, camera on, notebook out.',
    },
  ],

  // Days off school: the morning text comes later.
  dates: Object.fromEntries(
    NO_SCHOOL.map((d) => [d, [{ time: '07:30', text: 'No school today, {name}. Prayer first, then the big glass of water. The plan still runs today.' }]]),
  ),
};
