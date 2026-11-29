// Eric. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Central time. Prays first. The plant 2:00 to 10:30 PM, seven minutes away. College in 30 minute blocks at 10:45.
// Trains at JET 8:45 to 9:45 Tue/Wed/Thu/Sat/Sun, sun and sprints Mon, Friday is the rest day: Mass and Adoration at St. Bernard.
// Bible before bed, lights out 11:45. Started at 180 lb.
// The site shows the plant shift every day of the week. If he has weekends off, change days on the work texts.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'eric',
  name: 'Eric',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://endearing-kitsune-4f253a.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '07:15',
      days: 'daily',
      text: [
        'Good morning, {name}. Pray first, then 16 oz of water with mineral salt. The shake at 7:30.',
        '{name}, up at 7:15. Prayer, water with salt, the shake. Set the tone before anything else.',
      ],
    },
    { time: '08:25', days: 'mon', text: 'Sun and sprints at 8:30, outside, not the gym. Ten rounds of 60 on, 120 off. Open hands.' },
    {
      time: '08:40',
      days: 'tue,wed,thu,sat,sun',
      text: [
        'JET at 8:45, {name}. Creatine in the water. One hour, every set with full intent.',
        'Training at 8:45. Show up, set the pins, execute the plan. Consistency is what changes you.',
      ],
    },
    { time: '08:25', days: 'fri', text: 'Rest day, {name}. Mass and Adoration at St. Bernard. Phone off, not silent.' },
    {
      time: '09:55',
      days: 'daily',
      text: 'The plate by 10:15: sirloin, eggs, rice, avocado. Sit down for it. College at 10:45, 30 on and 5 off.',
    },
    {
      time: '16:35',
      days: 'daily',
      text: 'The box at 4:40: beef, rice, peppers. Twenty minutes, sitting down. Water bottle on the bench.',
    },
    {
      time: '22:25',
      days: 'daily',
      text: [
        'Off at 10:30. Straight home, the fridge is closed. Shower, warm milk, magnesium. Lights out 11:45.',
        'Shift done, {name}. Shut down, then fifteen minutes in the Word with the phone in the kitchen. Lights out 11:45.',
      ],
    },
  ],

  dates: {},
};
