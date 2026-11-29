// Jacob (majestic-arithmetic site, not Jacob Newlin). Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Central time, Cedar Rapids. Construction site 7 AM to 3 PM. Up 5:45, breakfast before the truck, the big plate in the tent.
// Trains at home at 4: Session A Mon, B Tue, C Thu, D Fri. Wed: the walk with the vest and the cook.
// Last meal at the table at 6 (his dad cooks), the walk after, the build hour, lights out 9:45 (Fri and Sat 11:30).
// Sunday: check-in at 9, the roast, the group call at 7 PM his time. Goal 185 in twelve months.
// Add his cell number (phone) and the texts start.

const OFF_DAYS = ['2026-12-24', '2026-12-25', '2027-01-01'];

export default {
  slug: 'jacob',
  name: 'Jacob',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://majestic-arithmetic-5d96b7.netlify.app/',
  start: '2026-11-23',
  end: null,
  active: true,

  daily: [
    {
      time: '05:45',
      days: 'weekdays',
      except: OFF_DAYS,
      text: [
        'Good morning, {name}. Standing when the alarm stops, no snooze. Water with salt, then breakfast before the truck.',
        '{name}, 5:45. Two egg muffins and the chocolate milk, then the cooler and the truck. Do the morning stretch all the way.',
      ],
    },
    {
      time: '12:35',
      days: 'weekdays',
      except: OFF_DAYS,
      text: 'The big plate at 12:40 in the tent: sixty seconds in the microwave, then sit down and eat all of it.',
    },
    { time: '15:55', days: 'mon', except: OFF_DAYS, text: 'Session A at 4: upper, the press. Two boiled eggs and a banana first. Log the top set.' },
    { time: '15:55', days: 'tue', except: OFF_DAYS, text: 'Session B at 4: lower, the base. Under an hour, every set logged, {name}.' },
    { time: '15:55', days: 'wed', except: OFF_DAYS, text: 'The walk with the vest at 4: 35 minutes outside. Then the cook: three pounds of thighs for the week.' },
    { time: '15:55', days: 'thu', except: OFF_DAYS, text: 'Session C at 4: upper, the pull. Eggs and a banana first, then go to work.' },
    { time: '15:55', days: 'fri', except: OFF_DAYS, text: 'Session D at 4: lower and the engine. Finish the week with your best session.' },
    {
      time: '17:55',
      days: 'mon,tue,wed,thu',
      text: [
        'Last meal at 6 at the table. Meat first, then one serving of the rest. Fifteen minute walk after.',
        'Last meal at 6, {name}. Protein first, then the walk around the neighborhood. Then an hour on the build.',
      ],
    },
    {
      time: '17:55',
      days: 'fri',
      text: 'Last meal at 6, {name}. Eat before you go out tonight. Enjoy your night and be home by 11.',
    },
    {
      time: '21:10',
      days: 'mon,tue,wed,thu,sun',
      text: 'Pack the cooler for tomorrow and put the phone on the kitchen charger at 9:15. Lights out 9:45.',
    },
    {
      time: '22:55',
      days: 'fri,sat',
      text: 'Phone to the kitchen at 11. Five minutes of hamstrings, then lights out 11:30.',
    },

    // Weekend.
    {
      time: '07:30',
      days: 'sat',
      text: 'Saturday, {name}. Water with salt, then a real breakfast at 8: four eggs, toast, fruit, a glass of milk.',
    },
    {
      time: '09:25',
      days: 'sat',
      text: 'Outside before noon: forty five minutes with the vest. Then the big plate at 12:30.',
    },
    {
      time: '17:55',
      days: 'sat',
      text: 'Last meal at 6 with your dad and the game. Protein first, whatever the spot.',
    },
    {
      time: '07:30',
      days: 'sun',
      text: 'Sunday, {name}. Check-in at 9: the weight, the waist, the week, one win. Then the roast goes in.',
    },
    {
      time: '17:25',
      days: 'sun',
      text: 'Portion the week at 5:30: Monday to Wednesday lunches into glass. Group call at 7 your time.',
    },
  ],

  dates: Object.fromEntries(
    OFF_DAYS.map((d) => [d, [{ time: '07:30', text: 'Day off the site, {name}. Water with salt, a real breakfast, and get outside before noon.' }]]),
  ),
};
