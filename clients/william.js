// William. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. On site Mon to Fri 7:00 to 3:30. Up 5:30. Zone West at 4 Mon/Tue/Thu, Sat at 8.
// The block (45 minutes on his business) every weeknight, the prayer and magnesium at 8:30, in bed 9:30.
// Saturday: the market, the build (maintenance plans). Sunday: Mass, the shop, the prep, check-in at 6, the call at 7:30.
// Use this newer site, not the two older copies.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'william',
  name: 'William',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://jolly-moxie-b0fc9a.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '05:30',
      days: 'weekdays',
      text: [
        'Good morning, {name}. First alarm, phone stays in the living room. Water with electrolytes and creatine, then breakfast.',
        '{name}, 5:30. Water, the blender, eggs in the beef bacon fat. Cooler behind the seat by 6:45.',
      ],
    },
    {
      time: '11:55',
      days: 'weekdays',
      text: 'Lunch at noon, thirty minutes on the plywood: container one and two and a half cups of rice. Eat all of it.',
    },
    {
      time: '15:25',
      days: 'mon,tue,thu',
      text: [
        'Off site. Pine pollen on the drive, straight to Zone West. Train at 4, one hour. Three minutes rest on the big lifts.',
        'Zone West at 4, {name}. Straight there, not home first. The raw milk shake within 30 minutes of the last set.',
      ],
    },
    {
      time: '15:25',
      days: 'wed,fri',
      text: 'Off site. Home, not the couch: the block first, 45 minutes on the business, phone face down.',
    },
    {
      time: '18:40',
      days: 'weekdays',
      text: 'Dinner at 6:45: protein first, two cups of rice or a potato and a slice of sourdough.',
    },
    {
      time: '20:25',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Magnesium at 8:30, the prayer, one text. Pack tomorrow at 9, in bed 9:30.',
        'Wind down, {name}. Magnesium, five minutes of prayer, then pack the cooler. Eight hours starts at 9:30.',
      ],
    },

    // Weekend.
    { time: '06:30', days: 'sat', text: 'Saturday, {name}. Water and the honey shake, then train at 8.' },
    { time: '09:55', days: 'sat', text: 'The market downtown at 10: eggs, raw milk, the cheddar, two sourdough loaves.' },
    { time: '12:25', days: 'sat', text: 'The build at 12:30: two hours on the maintenance plans. Get two clients closer.' },
    { time: '08:30', days: 'sun', text: 'Mass this morning, {name}. The phone stays in the truck.' },
    { time: '12:25', days: 'sun', text: 'Sprouts or Earth Fare at 12:30 with the list. Eat before the prep at 3.' },
    { time: '17:55', days: 'sun', text: 'Check-in at 6: send it to Omar. The group call at 7:30, camera on.' },
    { time: '20:25', days: 'sun', text: "Magnesium, fill the organizer, Monday's container in the fridge. In bed 9:30." },
  ],

  dates: {},
};
