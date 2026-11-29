// Blaize. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Webster, South Dakota, Central time, until the move to Florida. When he moves, change timezone to America/New_York.
// Day trader: up 7:30, the open 8:30-10, Prairie Lakes (45 min drive) at 10:55, the big plate after, the close at 3.
// Line cook shifts Tue and Fri 4-9 PM, Sun 3-9 PM, until Dec 31. Meal prep ("the cook") Mon and Thu 3:30.
// Started 135.8 lb. Goal 150 by day 84, 165 in twelve months. Check-in Sunday 10 AM.
// Add his cell number (phone) and the texts start.

const MARKET_CLOSED = ['2026-12-25', '2026-12-31', '2027-01-01'];

export default {
  slug: 'blaize',
  name: 'Blaize',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://calm-blancmange-34f898.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '07:25',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Good morning, {name}. Up at 7:30 on one alarm. Salt water, then ten minutes of sun on the step before any screen.',
        '{name}, 7:30. On your feet when the alarm stops. Water with salt, the step, then breakfast before the open.',
      ],
    },
    {
      time: '07:25',
      days: 'sun',
      text: 'Sunday, {name}. Weigh in after the bathroom and before water, then the waist at the navel. Check-in at 10.',
    },

    // Training. Drive to Prairie Lakes at 10:10, session at 10:55.
    { time: '10:05', days: 'mon', except: MARKET_CLOSED, text: 'Drive to Prairie Lakes at 10:10. Session A: chest and triceps. Log every set and remember the top weight for Sunday.' },
    { time: '10:05', days: 'tue', except: MARKET_CLOSED, text: 'Prairie Lakes at 10:10, {name}. Session B: back and biceps. One hour, every set logged.' },
    { time: '10:05', days: 'wed', except: MARKET_CLOSED, text: 'Drive to Prairie Lakes at 10:10. Session C: legs and shoulders. Last set one short on the bar, cables to failure.' },
    { time: '10:05', days: 'thu', except: MARKET_CLOSED, text: 'Prairie Lakes at 10:10, {name}. Session D is the press day: chest, shoulders and arms. Wraps on.' },
    { time: '10:05', days: 'fri', except: MARKET_CLOSED, text: 'Drive to Prairie Lakes at 10:10. Session E is the pull day: back and legs. Finish the week strong.' },

    {
      time: '12:40',
      days: 'weekdays',
      text: [
        'Big plate within an hour of your last set: 8 oz beef or venison, a cup and a half of rice, vegetables. This plate builds the muscle.',
        '{name}, the big plate is the meal that moves you toward 165. Beef or venison, rice, vegetables in butter. Eat all of it.',
      ],
    },
    {
      time: '15:25',
      days: 'mon,thu',
      text: 'The cook at 3:30, {name}: five pounds of beef or venison with the liver, a tray of thighs. One hour of prep covers the next days.',
    },

    // Shift days, until Dec 31.
    {
      time: '15:20',
      days: 'tue,fri',
      until: '2026-12-31',
      text: 'Shift tonight 4 to 9. Plate five before the rush, plate six when it slows. You cook all night, so make sure you eat too.',
    },
    {
      time: '14:20',
      days: 'sun',
      until: '2026-12-31',
      text: 'Shift at 3, {name}. Plate five before the rush, plate six when it slows. Group call is at 7. Catch the recording at home tonight.',
    },
    {
      time: '21:25',
      days: 'tue,fri,sun',
      until: '2026-12-31',
      text: 'Off the line. Thirty minutes of chart, not two hours. Journal the day, set tomorrow, lights out 11:30.',
    },

    // Last meal and the night plate on non-shift evenings.
    {
      time: '18:25',
      days: 'mon,wed,thu',
      text: [
        'Last meal at 6:30, {name}. Steak, salmon or thighs from the cook, with potatoes and vegetables. Finish the plate.',
        'Last meal at 6:30. Protein first, then the rest. Every full plate is another step toward 165.',
      ],
    },
    {
      time: '18:25',
      days: 'tue,fri,sun',
      from: '2027-01-01',
      text: 'Last meal at 6:30, {name}. Protein first, then potatoes and vegetables. Finish the plate.',
    },
    {
      time: '18:25',
      days: 'sat',
      text: 'Last meal at 6:30: steak tacos, double the meat, rice and beans. Protein first, stop at full.',
    },
    {
      time: '20:55',
      days: 'mon,wed,thu,sat',
      text: 'Night plate at 9: three eggs, or Oikos with honey and berries. Magnesium with it. Screens off 10:45, lights out 11:30.',
    },

    // Saturday.
    {
      time: '10:25',
      days: 'sat',
      text: "Group session at 10:30, {name}, or the chart, or the stand. Something with a purpose. Big plate at 12:30.",
    },
  ],

  dates: {},
};
