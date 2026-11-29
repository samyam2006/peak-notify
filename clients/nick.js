// Nick. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// MEDELLIN, COLOMBIA (America/Bogota). Needs a +57 number, Twilio geo permissions for Colombia,
// and the sign-up page only takes US numbers today. See README "International clients".
// Runs his company remotely (the team on Discord, Stripe). Up 7, the walk uphill with the pack, work blocks 9 to 12 and 1:15 to 3.
// The 3:15 dip goes outside, not on the couch. Gym Tue (A push) and Thu (B pull) at 5 PM, Sat 10 AM (C legs and arms).
// Sunday: admin at 2, check-in at 6, the group call at 8. Started 140. Quitting the pen.
// Add his cell number (phone) and the texts start.

const HOLIDAYS = ['2026-12-08', '2026-12-25', '2027-01-01', '2027-01-11'];

export default {
  slug: 'nick',
  name: 'Nick',
  phone: '+57XXXXXXXXXX',
  timezone: 'America/Bogota',
  site: 'https://grand-queijadas-5bc5cd.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '07:00',
      days: 'daily',
      text: [
        'Good morning, {name}. Standing when the alarm stops. Salt water, the balcony, then thirty minutes uphill with the pack.',
        '{name}, 7:00. Water with salt, ten minutes on the balcony, then the walk. Uphill first.',
      ],
    },
    {
      time: '08:55',
      days: 'weekdays',
      except: HOLIDAYS,
      text: [
        'The first block, 9 to 12: your best hours. Spend them on the one thing that grows the company.',
        'Deep work at 9, {name}. One thing that moves the company forward. Discord can wait until lunch.',
      ],
    },
    {
      time: '15:10',
      days: 'weekdays',
      except: HOLIDAYS,
      text: '3:15 is the dip. Twenty minutes outside instead of lying down. Then the 4 o\'clock plate.',
    },
    { time: '16:35', days: 'tue', text: 'Moto to the gym at 4:40. Session A at 5: push. Forty five minutes, every set logged. Big plate within the hour.' },
    { time: '16:35', days: 'thu', text: 'Moto to the gym at 4:40. Session B at 5: pull. Every set logged, then the big plate.' },
    {
      time: '18:25',
      days: 'mon,wed,fri,sun',
      text: 'Dinner at 6:30: steak, salmon or chicken, rice or pasta, half an avocado. Magnesium with it.',
    },
    { time: '09:30', days: 'sat', text: 'Moto to the gym at 9:35. Session C: legs, glutes and arms. Bring a friend.' },
    { time: '18:55', days: 'sat', text: 'Plate night at 7, with people, {name}. Enjoy it. Protein first.' },
    { time: '13:55', days: 'sun', text: "Admin at 2, two hours: payroll, the numbers, Monday's meeting. Then the week is set." },
    { time: '17:55', days: 'sun', text: 'Check-in at 6: send it to Omar on Telegram. Group call at 8, camera on.' },
    {
      time: '21:55',
      days: 'daily',
      text: [
        'Screens off at 10, phone on the charger across the room. Lights out 10:30 for eight and a half hours.',
        'Shut it down, {name}. Shower, phone across the room, sound machine on. Lights out 10:30.',
      ],
    },
  ],

  dates: {},
};
