// Raheem. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Pacific time, eastern Washington. Site work Mon to Fri 6:00 to 4:30, staying at a hotel near the site with his roommate.
// Up 4:30 for wudu and Fajr, ten meals packed for the week, shake bottles at 10 and 3, the shawarma bowl at noon.
// Anytime Fitness 5:30 PM Mon to Thu, lights out 8:30. Friday: the drive home to Yakima.
// His site has no lock right now (anyone with the link can open it). Ask Omar to turn the code on.
// The site doesn't fill in weekends, so weekends get no texts.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'raheem',
  name: 'Raheem',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Los_Angeles',
  site: 'https://silly-youtiao-2c9edb.netlify.app/',
  start: '2026-10-19',
  end: null,
  active: true,

  daily: [
    {
      time: '04:30',
      days: 'weekdays',
      text: [
        'Good morning, {name}. 24 oz of water with sea salt, wudu and Fajr. Then the cooler and both shake bottles.',
        '{name}, 4:30. Water, Fajr, pack the cooler. Out the door at 5:25 with everything you need.',
      ],
    },
    {
      time: '09:55',
      days: 'weekdays',
      text: '10 AM bottle: first break, two minutes to drink it. Hunger doesn\'t matter, the plan does.',
    },
    {
      time: '11:55',
      days: 'weekdays',
      text: 'Shawarma bowl at 12: site microwave, in the glass, lid loose, five minutes. Sit down and eat all of it.',
    },
    {
      time: '16:30',
      days: 'mon,tue,wed,thu',
      text: [
        'Shift done. Banana and three dates on the way out, then Anytime Fitness at 5:30. Full effort for an hour.',
        'Off the site, {name}. Fast fuel now, train at 5:30, then the pasta bake as soon as you walk in.',
      ],
    },
    {
      time: '19:25',
      days: 'mon,tue,wed,thu',
      text: 'Set up tomorrow: blend the shake into two bottles, rinse the glass. Phone across the room at 8, lights out 8:30.',
    },
    {
      time: '16:30',
      days: 'fri',
      text: 'Week done, {name}. The beef pasta bake, then the drive home to Yakima. Milk, a banana and dates when you get in.',
    },
  ],

  dates: {},
};
