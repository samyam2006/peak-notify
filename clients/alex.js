// Alex. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. Works 7:30 to 4 at the mill, Saturday early shift 6 to 2:30. Foot pain, on Ryan's protocol.
// Up 5:30 (Sat 4:00), foot routine before the first step, six feeds, broth after work, training Tue and Fri at 5
// in the basement, dinner 7, last call 8:30, stretches 8:50, lights out 9:45.
// Sunday is off: up at 7, the swim or two dog walks, prep, check-in to Omar.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'alex',
  name: 'Alex',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://meek-lamington-512e54.netlify.app/',
  start: '2026-10-26',
  end: null,
  active: true,

  daily: [
    {
      time: '05:30',
      days: 'weekdays',
      text: [
        'Good morning, {name}. Before your first step: the towel stretch, the bed mobility, then the ball. Five minutes protects your feet all day.',
        '{name}, phone stays on the dresser. Mobility in bed first, then the roller and the ball. Your feet set the tone for the day.',
      ],
    },
    {
      time: '04:00',
      days: 'sat',
      text: 'Early shift, {name}. Towel stretch and bed mobility before your first step, then the roller and the ball. Clock in at 6.',
    },
    {
      time: '12:55',
      days: 'weekdays',
      text: [
        'Lunch at 1:00: the hot jar, then ten minutes outside, seated, no sunglasses. Stay on all six feeds today, {name}.',
        'Lunch at 1:00, {name}. Eat the jar, get your ten minutes of sun, and keep your feet up on the break.',
      ],
    },
    {
      time: '16:25',
      days: 'tue,fri',
      text: 'Off the clock, {name}. Broth, juice and bread at 4:30, then train at 5 in the basement. Push and pull, every set with intent.',
    },
    {
      time: '16:25',
      days: 'mon,wed,thu',
      text: "Off the clock, {name}. Broth at 4:30 with the ball under each arch, then Ryan's routine at 4:45 and the block at 5.",
    },
    {
      time: '15:05',
      days: 'sat',
      text: "Off the line, {name}. Broth first, then Ryan's prep and legs on the machines at 3:30. All six feeds today.",
    },
    {
      time: '18:55',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Dinner at the family table at 7:00. Protein first: double the beef before the rice.',
        'Dinner at 7:00, {name}. Protein first, sit down, eat with the family. Last call at 8:30.',
      ],
    },
    {
      time: '20:45',
      days: 'daily',
      text: [
        "Evening stretches at 8:50, spacers in. Then pack tomorrow's bag, magnesium, phone on the dresser. Lights out 9:45.",
        '{name}, stretches at 8:50 and spacers in. A book in bed, not the feed. Lights out 9:45 for a full night.',
      ],
    },

    // Sunday is off.
    {
      time: '07:00',
      days: 'sun',
      text: 'Sunday, {name}. Coffee outside at 7: sun and grounding, toe spacers on the grass. Easy day: the swim or two dog walks.',
    },
    {
      time: '12:00',
      days: 'sun',
      text: 'Two jobs today, {name}: get the prep done for the week, and send Omar your check-in.',
    },
  ],

  dates: {},
};
