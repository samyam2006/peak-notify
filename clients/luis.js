// Luis. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// GERMANY (Europe/Berlin, Cologne area). Needs a +49 number, Twilio geo permissions for Germany,
// and the sign-up page only takes US numbers today. His plan uses 24-hour times, so these texts do too.
// Landscaping Tue to Fri 7:00 to 17:00 (Fri to 15:00). Monday: gym at 6:00, the office with his mentor, study group 18:00.
// Gym Mon (D), Fri 16:30 (A), Sat 7:15 (B), Sun 7:15 (C). Business block Tue and Thu, prep Wed and Sun.
// Started 76.4 kg, goal 80 kg by day 84, 85 kg in twelve months. Check-in Sunday 19:15.
// Add his cell number (phone) and the texts start.

const NO_WORK = ['2026-12-25', '2027-01-01'];

export default {
  slug: 'luis',
  name: 'Luis',
  phone: '+49XXXXXXXXXXX',
  timezone: 'Europe/Berlin',
  site: 'https://animated-unicorn-51eb4b.netlify.app/luis/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '05:30',
      days: 'tue,wed,thu,fri,sat,sun',
      text: [
        'Good morning, {name}. 5:30, first alarm, standing. Shilajit in warm water, a big glass of water, a prayer.',
        '{name}, up and standing. Water, shilajit, prayer, then breakfast at 5:45. Own the first hour.',
      ],
    },
    {
      time: '05:30',
      days: 'mon',
      text: 'Good morning, {name}. The drink and a prayer, then the gym at 6:00. Session D: sprints, jumps, legs.',
    },
    { time: '08:30', days: 'mon', text: "Today on paper: five tasks for the office, in order. Put first the one you'd most like to put off." },
    { time: '17:25', days: 'mon', text: 'The dinner box at 17:30, warm, before the study group at 18:00. Notes on paper, phone face down.' },
    { time: '21:10', days: 'mon', text: 'Home. The last plate: the skyr bowl and magnesium. Screens off 21:30, lights out 22:00.' },

    // Work days.
    {
      time: '09:55',
      days: 'tue,wed,thu',
      except: NO_WORK,
      text: 'First break at 10:00: three eggs, two bananas. Eat first, then the hours sheet.',
    },
    { time: '10:25', days: 'fri', except: NO_WORK, text: 'The break at 10:30, the only one today. The lunch box first, all of it.' },
    {
      time: '17:25',
      days: 'tue,wed,thu',
      except: NO_WORK,
      text: [
        'Home at 17:30. This hour decides the evening. Phone stays in the bag. Dinner at 18:00: 200 g of beef, rice, vegetables.',
        "Through the door, {name}. Don't reach for the phone. Dinner at 18:00, the big one, then the evening block.",
      ],
    },
    { time: '18:40', days: 'tue,thu', text: 'The business block at 18:45: forty five minutes on the financial services. One task, finished.' },
    { time: '18:40', days: 'wed', text: 'The prep at 18:45, one hour: two lunch boxes, nine eggs boiled, the rice, for Thursday and Friday.' },
    { time: '15:40', days: 'fri', except: NO_WORK, text: 'Off at 15:00. The pre workout drink at 15:45, then Session A at 16:30: upper, chest first.' },

    // Weekend.
    { time: '06:55', days: 'sat', text: 'To the gym at 7:00, {name}. Session B: lower, the strength. Home the long way, in the daylight.' },
    { time: '06:55', days: 'sun', text: 'To the gym at 7:00. Session C: upper, the pull. Then the prep at 9:30.' },
    { time: '10:55', days: 'sun', text: 'The week on paper at 11:00: what you want each day to hold. Then lunch and family.' },
    { time: '19:10', days: 'sun', text: 'Check-in at 19:15, {name}: send it to Omar. Then the last plate and an early night.' },

    {
      time: '20:25',
      days: 'tue,wed,thu,fri,sat,sun',
      text: [
        'Screens off at 20:30. Tomorrow on paper: three lines on today, five tasks for tomorrow. Lights out 21:30.',
        'Ten pages, then screens off at 20:30, {name}. Lights out 21:30 for eight hours.',
      ],
    },
  ],

  dates: {},
};
