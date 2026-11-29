// Kyale. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time, Florida. Roofer. Prays first. Up 3:30, the big three for his back, EOS gym at 4, church at 6,
// van loaded 7:45, on the clock 8 to 4:30 in the sun, dinner at Zion 6:30, lights out 8:30.
// The site shows the same day every day of the week. If he has days off, change days on the work texts.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'kyale',
  name: 'Kyale',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://prismatic-treacle-068c0c.netlify.app/',
  start: '2026-10-26',
  end: null,
  active: true,

  daily: [
    {
      time: '03:30',
      days: 'daily',
      text: [
        'Good morning, {name}. Pray first, then water with salt. The big three on the floor, then EOS at 4.',
        '{name}, 3:30. Prayer, water, bird dog, side plank, curl up. Train at 4 with creatine in your water.',
      ],
    },
    {
      time: '07:40',
      days: 'daily',
      text: 'Van loaded by 7:45: the food jar, the 3 PM bag and the gallon from home. Drink it all day on that roof.',
    },
    {
      time: '11:55',
      days: 'daily',
      text: [
        'Lunch at noon, the big plate. Sit down for it, out of the sun. Keep sipping the gallon.',
        'Noon, {name}. Eat the big plate sitting down. Fuel is what gets you through the afternoon heat.',
      ],
    },
    {
      time: '18:25',
      days: 'daily',
      text: 'Dinner at 6:30: two plates at Zion, protein first.',
    },
    {
      time: '19:55',
      days: 'daily',
      text: "Wind down at 8: blend tomorrow's jar, pack the bag, fill the food jar, shower, magnesium. Lights out 8:30.",
    },
  ],

  dates: {},
};
