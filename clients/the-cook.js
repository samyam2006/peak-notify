// DRAFT from two screenshots of this client's plan site (THE COOK / HEALTH).
// Fill in name, phone and site. Check the times and the days marked "guess" against the full plan.
//
// Time zone: the site showed 6:09 PM when it was 7:10 PM Eastern, so the plan runs on Central time.
// Day shape read off the site's timeline: up 7:30, sun on the step 7:40, market 8:30-10:00,
// the session 11-12, market 1:00-3:00, the cook 3:30, last meal 6:30, asleep 11:30-7:30.

export default {
  slug: 'the-cook',
  name: 'CLIENT NAME',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Chicago',
  site: 'https://CLIENT-SITE.netlify.app',
  start: '2026-11-16', // "Monday, Nov 16. Week 1, day 1"
  end: null,
  active: true,

  daily: [
    {
      time: '07:30',
      text: [
        "Up. Ten minutes on the step at 7:40, no glasses. That's the sun you get today.",
        '7:40 on the step. Ten minutes, no glasses, before any screen.',
      ],
      except: ['2026-11-22'], // kit morning has its own text
    },
    {
      // guess: session on market days. US markets are closed Thanksgiving.
      time: '10:50',
      days: 'weekdays',
      text: 'The session at 11. Close the screens and go.',
      except: ['2026-11-26'],
    },
    {
      // guess: Monday cook covers Tue-Thu. Add the second cook day once you check the plan.
      time: '15:20',
      days: 'mon',
      text: 'The cook at 3:30. 5 lb beef or venison with the liver, a tray of thighs, two rice cooker loads, potatoes, a dozen eggs. Tue-Thu into glass.',
    },
    {
      time: '18:20',
      text: [
        "Last meal at 6:30. Eat all of it. 165 doesn't happen on half a plate.",
        'Last meal of the day at 6:30. Clear the plate.',
      ],
    },
    {
      time: '22:45',
      text: 'Screens off. Lights out by 11:30 for the full eight hours.',
    },
  ],

  dates: {
    '2026-11-16': [{ time: '19:30', text: "Order the Rythm kit tonight if it isn't ordered. It's for Sunday the 22nd." }],
    '2026-11-17': [{ time: '08:00', text: "If the Rythm kit still isn't ordered, do it before the bell. Sunday is {until:2026-11-22}." }],
    '2026-11-21': [
      {
        time: '19:30',
        text: "Kit tomorrow. Fasted means water only from tonight until it's done. Put the kit next to the coffee so it comes first.",
      },
    ],
    '2026-11-22': [
      {
        time: '07:30',
        text: 'Kit first. Fasted, before coffee, inside the hour. Then the step at 7:40. Your first testosterone number is in that kit.',
      },
    ],
  },

  // Turn this on to have Claude write the morning text from the site instead of the 7:30 one above.
  // ai: { time: '07:30', notes: 'Trader on Central time. Underweight, goal 165. Blunt, short.', fallback: 'The step at 7:40. Then the plan: {site}' },
};
