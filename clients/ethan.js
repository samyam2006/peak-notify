// Ethan. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. College student. Up 7:30, salt water and sun, the floor five (posture work).
// Walks to Steelyard and trains at 9 Mon/Tue/Thu/Fri, the long walk Wed. Two 25 minute work blocks after lunch.
// Soccer nights or the build at 6:30, club Wed 6:15. Water off at 9, last call 9:30, lights out 10:45.
// Use this newer site, not the two older copies.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'ethan',
  name: 'Ethan',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://unique-crostata-09acf8.netlify.app/',
  start: '2026-10-26',
  end: null,
  active: true,

  daily: [
    {
      time: '07:30',
      days: 'daily',
      text: [
        'Good morning, {name}. Feet on the floor before the second ring. Salt water, sun, then the floor five.',
        '{name}, first ring. Water with salt, get in the sun, then dead hangs, wall slides and chin tucks.',
      ],
    },
    {
      time: '08:40',
      days: 'mon,tue,thu,fri',
      text: [
        'Walk to Steelyard at 8:45, ten minutes on foot. Train at 9: one hour, 2 to 3 minutes rest on the barbell.',
        'Steelyard at 9, {name}. Walk there, then put real effort into every working set.',
      ],
    },
    {
      time: '08:55',
      days: 'wed',
      text: 'The walk at 9: thirty minutes outside with an audiobook, then the stretch.',
    },
    {
      time: '12:55',
      days: 'mon,wed',
      text: 'Lunch at 1: beef and rice, hot, sitting down. Then fifteen minutes outside to beat the 2 PM crash.',
    },
    {
      time: '12:25',
      days: 'tue,thu,fri,sat,sun',
      text: 'Lunch at 12:30, sitting down. Then block one at 1:15: 25 minutes, phone in the other room, door closed.',
    },
    {
      time: '18:25',
      days: 'mon,tue,thu,fri,sat,sun',
      text: [
        'Soccer at 6:30, or 90 minutes on the build. Either way, the evening has a purpose.',
        '{name}, the evening block: soccer or the build. Protein first at dinner after.',
      ],
    },
    {
      time: '18:10',
      days: 'wed',
      text: 'Club at 6:15, {name}. Dinner right after: protein first.',
    },
    {
      time: '20:55',
      days: 'daily',
      text: [
        'Last water at 9, then magnesium. Last call at 9:30: yogurt, honey, pumpkin seeds, blueberries. Lights out 10:45.',
        'Water off at 9, {name}. Laptop closed, shower, tomorrow ready. Lights out 10:45 for eight and a half hours.',
      ],
    },
  ],

  dates: {},
};
