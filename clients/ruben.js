// Ruben (idyllic-heliotrope site, code 165; not Rueben on inspiring-figolla). Built from his plan site's own day schedule
// (dayPlan), read Nov 28.
// Pacific time. Up 8:30 with the sunrise, no alarm. In Shape at noon Mon/Tue/Thu/Fri with his girlfriend, the long session;
// sprints and shins Wed; the garage Sat; the walk Sun. Blocks on the AI course and the detailing build at 3:15 and 7:30.
// Phone in the kitchen at 11, lights out 11:30. Sunday prep at 5.
// His plan is built around raw foods; these texts mention meals by name only.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'ruben',
  name: 'Ruben',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Los_Angeles',
  site: 'https://idyllic-heliotrope-c85782.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '08:30',
      days: 'daily',
      text: [
        'Good morning, {name}. Up with the sunrise. The blend first, then twenty minutes barefoot outside at 9:45.',
        '{name}, the day starts now. The blend, then the beet juice and the sun on your face.',
      ],
    },
    {
      time: '10:25',
      days: 'mon,tue,wed,thu,fri,sat',
      text: 'Plate one at 10:30: three eggs, the cheddar with honey, a cup of fruit. Fuel up before training.',
    },
    {
      time: '11:55',
      days: 'mon,tue,thu,fri',
      text: [
        'In Shape at noon, the long one: seventy five minutes. Every set logged.',
        'Noon session, {name}. Seventy five minutes of focused work. The bowl right after.',
      ],
    },
    { time: '11:55', days: 'wed', text: 'Sprints at noon: eight on grass, walk back between them. Then ten minutes on the shins.' },
    { time: '11:55', days: 'sat', text: 'The garage at noon: handstand push ups, the muscle up ladder, the bag, the neck. Forty minutes.' },
    { time: '11:55', days: 'sun', text: 'The walk at noon: thirty minutes barefoot, sun on your face, no phone in your hand.' },
    {
      time: '15:10',
      days: 'daily',
      text: [
        'The block at 3:15: ninety minutes on the AI course or the detailing build. Phone in the kitchen.',
        'Ninety minutes of building at 3:15, {name}. The detailing business grows in these blocks.',
      ],
    },
    { time: '16:55', days: 'sun', text: 'Prep at 5: seven glass boxes for the week. Set yourself up to win Monday.' },
    {
      time: '22:55',
      days: 'daily',
      text: 'Phone on the kitchen charger at 11. The call ends standing up. Lights out 11:30.',
    },
  ],

  dates: {},
};
