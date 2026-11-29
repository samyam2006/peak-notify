// Angel. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Arizona time (no daylight saving). Weekdays: up 4:30, clock in 5:30 at the warehouse, ladders 7:30 to 5,
// dinner 6, in bed 8:45. Friday: train at LA Fitness 6 PM, sauna. Weekends: up 6, train 6:40 AM, sauna, the big plate.
// Group call Wednesday evening. Prep Sunday 5 PM, check-in Sunday 7:15 PM. Started at 170 lb.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'angel',
  name: 'Angel',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Phoenix',
  site: 'https://jade-dasik-5acfad.netlify.app/angel/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    // Work days.
    {
      time: '04:30',
      days: 'weekdays',
      text: [
        'Good morning, {name}. 4:30, feet on the floor, no scroll. Salt water and creatine, then four eggs and beef bacon at the table.',
        '{name}, first alarm. Salt water, the pan, breakfast at the table. A strong morning makes the long day easier.',
      ],
    },
    {
      time: '11:25',
      days: 'weekdays',
      text: 'Lunch at 11:30: the hot jar in the truck. Container two at 2:30 is what keeps the afternoon from dragging.',
    },
    {
      time: '17:55',
      days: 'mon,tue,thu',
      text: [
        'Dinner at 6, protein first, at the table. Then ten minutes on the floor: hips, chest, shoulder, neck.',
        'Dinner at 6, {name}. Protein first. Sit, don\'t lay down. The ten minutes on the floor right after.',
      ],
    },
    {
      time: '17:55',
      days: 'wed',
      text: 'Dinner at 6, protein first. Ten minutes on the floor, then the group call, camera on. Say one thing.',
    },
    {
      time: '16:55',
      days: 'fri',
      text: 'Done for the week, {name}. Straight to LA Fitness for the 6:00 push session, not home first. Sauna after, then the post plate.',
    },
    {
      time: '19:55',
      days: 'mon,tue,wed,thu',
      text: 'Phone to the desk at 8:00. Magnesium, cooler packed for tomorrow. In bed 8:45, asleep by 9.',
    },
    {
      time: '20:25',
      days: 'fri',
      text: 'Phone to the desk at 8:30, {name}. Magnesium. In bed by 9 to recover from the session.',
    },

    // Weekends.
    {
      time: '06:00',
      days: 'weekends',
      text: [
        'Morning, {name}. Up at 6. Salt water, feed the dogs, ten minutes of sun facing east. LA Fitness at 6:40.',
        '{name}, the gym is empty at 6:40. Salt water, the dogs, the sun, the carb up bowl. Then go to work.',
      ],
    },
    {
      time: '08:15',
      days: 'weekends',
      text: 'The big plate right after the sauna, the biggest of the week. Then 30 minutes on the room and block one at 9:30.',
    },
    {
      time: '12:55',
      days: 'weekends',
      text: 'Out with friends? The car bag at 1: three eggs, an apple, a Chomps. Eat wherever you are, {name}.',
    },
    {
      time: '16:55',
      days: 'sun',
      text: 'Prep at 5, 90 minutes: eggs, rice, beef, potatoes, five boxes and five containers. Check in to Omar at 7:15.',
    },
    {
      time: '19:55',
      days: 'sat',
      text: 'Phone to the desk at 8. Magnesium, gym bag by the door for tomorrow. In bed by 9:30.',
    },
    {
      time: '19:55',
      days: 'sun',
      text: 'Phone to the desk at 8, {name}. The 4:30 alarm is back tomorrow. In bed by 9 for eight hours.',
    },
  ],

  dates: {},
};
