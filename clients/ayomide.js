// Ayomide. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time, Owings Mills area, UMBC student. Started at 208 lb.
// Up 6:30, drops his brother off 7:10, Planet Fitness 7:30 Mon/Tue/Thu/Fri, the long walk Wed and weekends.
// Eggs and beef at 9, the studio hour 9:30. Campus Mon/Wed, class 1 to 4 Tue/Thu then the dash (delivery driving).
// Home by 8:45 (his mom's rule), wind down 9:45, lights out 10:30.
// The site's weekend days aren't filled in, so weekends only get the morning, the walk and the wind-down.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'ayomide',
  name: 'Ayomide',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://luxury-palmier-2b3999.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '06:30',
      days: 'daily',
      text: [
        'Good morning, {name}. Up at 6:30, feet on the floor. Ten minutes outside with your eyes on the sky, then water with salt.',
        '{name}, 6:30. Alarm across the room, phone stays there. Sky first, water second. Own the first hour.',
      ],
    },
    {
      time: '07:20',
      days: 'mon,tue,thu,fri',
      text: [
        'Planet Fitness at 7:30. Sixty minutes, full effort, then twenty minutes outside. Eggs and beef at 9, sitting down.',
        'Gym at 7:30, {name}. Every set counts toward the goal. Twenty minutes of daylight after, then four eggs and beef.',
      ],
    },
    {
      time: '07:20',
      days: 'wed,sat,sun',
      text: 'The long walk at 7:30, {name}: sixty minutes at Hannah More or the UMBC loop. Steady pace, no shortcuts.',
    },
    {
      time: '16:25',
      days: 'mon,wed',
      text: 'The box at 4:30 between classes: chicken, plantain, vegetables. Sit down for twenty minutes. This is the feed that keeps you going.',
    },
    {
      time: '16:10',
      days: 'tue',
      text: 'The box in the car at 4:15, {name}, before the dash. Chicken, plantain, vegetables. Water in the car.',
    },
    {
      time: '17:10',
      days: 'thu',
      text: 'The box in the car at 5:15, {name}, before the dash. Chicken, plantain, vegetables. Water in the car.',
    },
    {
      time: '15:10',
      days: 'fri',
      text: 'The box at 3:15, then steps: soccer with your brother or 45 minutes at Soldiers Delight.',
    },
    {
      time: '20:10',
      days: 'mon,wed',
      text: 'The steak at 8:15: seven ounces, vegetables, half an avocado. Then thirty minutes on the walking pad.',
    },
    {
      time: '20:40',
      days: 'tue,thu,fri',
      text: 'Home by 8:45, {name}. The steak, seven ounces with vegetables and avocado. Then start winding down.',
    },
    {
      time: '21:40',
      days: 'daily',
      text: [
        'Wind down at 9:45: shower, magnesium, blue blockers, red light. Lights out 10:30 for eight hours.',
        'Lights out at 10:30, {name}. 6:30 is easy when 10:30 happens. Start the wind down now.',
      ],
    },
  ],

  dates: {},
};
