// Ele. Built from his plan site's own day schedule (dayBlocks), read Nov 28.
// Eastern time. Works at a clinic: Mon/Wed 8 to 5:30, Tue/Thu 6:30 to 12:30. Scripture every morning before the phone.
// Eating window: first meal around noon, the close at 8:30, window shut 8:45.
// Trains Mon 6 PM, Tue 1:30, Thu 2:30, Fri 10 AM. Detailing on the side. Church Sunday.
// Started 184 lb, waist 35. Engaged; the evening call ends the phone for the night.
// Add his cell number (phone) and the texts start.

export default {
  slug: 'ele',
  name: 'Ele',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://cerulean-sundae-b385ec.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    // Mornings.
    {
      time: '07:00',
      days: 'mon,wed',
      text: [
        'Good morning, {name}. Ten minutes of scripture before the phone opens for anything else. Then the light.',
        '{name}, first alarm. The chapter, then ten minutes of daylight. The clinic at 8, fasted, bottle full.',
      ],
    },
    {
      time: '05:45',
      days: 'tue,thu',
      text: 'Early day, {name}. Scripture first, then the light, then the clinic at 6:30. Water only until your first meal.',
    },
    {
      time: '08:30',
      days: 'fri,sat,sun',
      text: 'Good morning, {name}. The chapter before the phone, then get outside in the light.',
    },

    // Meals and training.
    { time: '11:40', days: 'mon', text: 'The break meal at 11:45, sitting down: beef, eggs, rice, vegetables. Fuel for the floor and for tonight.' },
    { time: '11:40', days: 'wed', text: 'The break meal at 11:45, the fat day plate: beef, eggs, avocado, no rice. Sit down for it.' },
    { time: '16:25', days: 'mon', text: 'The drink at 4:30: the pomegranate jar with honey and creatine. Train at 6: push, chest, shoulders, triceps.' },
    { time: '12:40', days: 'tue', text: 'Out of the clinic. Meal 1 and the drink at 12:45, then train at 1:30. Your top sets first.' },
    { time: '13:25', days: 'thu', text: 'Meal 1 and the drink at 1:30, {name}, then train at 2:30. Execute the top sets.' },
    { time: '09:55', days: 'fri', text: 'Train at 10, {name}. Meal 1 is in. Finish the training week strong.' },
    { time: '18:55', days: 'wed', text: 'The block at 7: sixty minutes on the business, phone in another room. Build something tonight.' },
    { time: '12:55', days: 'sat', text: 'The walk and the body work at 1: thirty minutes outside, then fifteen minutes of stretching.' },
    { time: '09:55', days: 'sun', text: 'Church, family and the reset today. Fit in a thirty minute walk outside at some point.' },

    // Evenings.
    {
      time: '20:25',
      days: 'mon,tue,wed,thu,sat,sun',
      text: [
        'The close at 8:30: cottage cheese, honey, raw cheese, fruit. Window shut by 8:45.',
        'Last meal of the day at 8:30, {name}. Cottage cheese, honey, fruit. Then the kitchen is closed.',
      ],
    },
    {
      time: '21:40',
      days: 'mon,wed',
      text: 'In bed at 9:45, {name}. Eight hours before the 5:45 alarm. Early days are won the night before.',
    },
    {
      time: '22:40',
      days: 'tue,thu,fri,sat,sun',
      text: 'Phone down after the call. In bed at 10:45, {name}. Protect the sleep.',
    },
  ],

  dates: {},
};
