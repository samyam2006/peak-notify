// Alonso. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Pacific time. Work days Mon, Thu, Fri, Sat, Sun: up 3:15, clock in 4:25, carts outside, clock out 1:00,
// nap, the block, dinner 5:00, in bed 6:15. Train Fri and Sun at 1:15 after work; rounds (walk and shadowboxing) Thu and Sat.
// Off days Tue and Wed: up 4:30, block one, sunrise walk, train at In Shape 8:00, Costco and prep Tue, the build Wed.
// Check-in Sunday at 3. Detailing business on the side.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'alonso',
  name: 'Alonso',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Los_Angeles',
  site: 'https://cute-crisp-885593.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    // Work days.
    {
      time: '03:15',
      days: 'mon,thu,fri,sat,sun',
      text: [
        'Good morning, {name}. Feet on the floor, phone stays on the counter. Salt water, then breakfast tacos at the table.',
        '{name}, 3:15. First alarm, no snooze. Salt water and four eggs before the drive. Win the morning.',
      ],
    },
    {
      time: '08:25',
      days: 'mon,thu,fri,sat,sun',
      text: "8:30 is the dip, {name}. You ate at 3:25 and 6:15, so it isn't hunger. Water, stay on your feet. Lunch at 9:10.",
    },
    {
      time: '12:55',
      days: 'mon',
      text: 'Clock out at 1. Banana in the car, then the 20 minute walk straight from the car, not the couch.',
    },
    {
      time: '12:55',
      days: 'thu,sat',
      text: 'Clock out at 1, {name}. Straight into the rounds: the 20 minute walk, three rounds of shadowboxing, then the stretch.',
    },
    {
      time: '12:55',
      days: 'fri',
      text: 'Clock out at 1. Train at 1:15, {name}. The bag is in the car, so go straight there.',
    },
    {
      time: '12:55',
      days: 'sun',
      text: 'Clock out at 1. Train at 1:15, then the bowl. Send Omar your check-in at 3.',
    },
    {
      time: '16:55',
      days: 'mon,thu,fri,sat,sun',
      text: 'Dinner at 5, protein first, at the table. Then pack tomorrow: two containers, a banana, the bottle, the gym bag.',
    },
    {
      time: '17:40',
      days: 'mon,thu,fri,sat,sun',
      text: [
        'Phone to the kitchen at 5:45. Magnesium, TV off. In bed by 6:15, asleep by 7. Nine hours is what powers the day.',
        '{name}, phone in the kitchen, lights down. In bed 6:15. Sleep is part of the plan, not a break from it.',
      ],
    },

    // Off days.
    {
      time: '04:30',
      days: 'tue,wed',
      text: 'Day off, same standard, {name}. Up at 4:30, salt water, ten minutes on the floor, breakfast tacos. Block one at 5:30.',
    },
    {
      time: '07:40',
      days: 'tue',
      text: 'Drive to In Shape at 7:45. Upper A at 8: bench and back. Film the bench.',
    },
    {
      time: '07:40',
      days: 'wed',
      text: 'Drive to In Shape at 7:45, {name}. Train at 8, full effort, every set logged.',
    },
    {
      time: '09:55',
      days: 'tue',
      text: 'The beef bowl at 10, the biggest plate of the day. Then Costco and 90 minutes of prep for the week.',
    },
    {
      time: '09:55',
      days: 'wed',
      text: 'The beef bowl at 10. Then two hours on the build: your own car first, filmed. That work is your business.',
    },
    {
      time: '17:10',
      days: 'tue,wed',
      text: 'Dinner at 5:15, protein first. Phone to the kitchen at 6, in bed by 6:30.',
    },
  ],

  dates: {},
};
