// DRAFT from two screenshots of this client's plan site (THE COOK / HEALTH).
// Texts are specific to this client: his schedule, his goal weight (165), his meal prep.
// Fill in name, phone and site. Check the times and the days marked "guess" against the full plan.
//
// Time zone: the site showed 6:09 PM when it was 7:10 PM Eastern, so the plan runs on Central time.
// Day shape read off the site's timeline: up 7:30, sun on the step 7:40, market 8:30-10:00,
// the session 11-12, market 1:00-3:00, the cook 3:30, last meal 6:30, asleep 11:30-7:30.

export default {
  slug: 'the-cook',
  name: 'CLIENT NAME', // placeholder until Omar sends the real first name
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
        'Good morning, {name}. Get outside at 7:40 for 10 minutes of sunlight, no sunglasses. It sets your energy for the whole day.',
        '{name}, start the day right: 10 minutes of morning sun at 7:40, before any screens. Small habits build big results.',
      ],
    },
    {
      // guess: session on market days. US markets are closed Thanksgiving.
      time: '10:50',
      days: 'weekdays',
      text: [
        'Training session at 11:00, {name}. Step away from the screens and give it full effort.',
        'Session at 11:00. Every rep moves you closer to 165. Show up and execute.',
      ],
      except: ['2026-11-26'],
    },
    {
      // guess: Monday prep covers Tue-Thu. Add the second prep day once you check the plan.
      time: '15:20',
      days: 'mon',
      text: 'Meal prep at 3:30: 5 lb beef or venison with liver, a tray of thighs, rice, potatoes and a dozen eggs. Prep today, win the week.',
    },
    {
      time: '18:20',
      text: [
        'Last meal at 6:30, {name}. Finish the full plate. Hitting your food every day is how you reach 165.',
        'Last meal of the day at 6:30. Eat all of it. Consistency is what builds the size.',
      ],
    },
    {
      time: '22:45',
      text: 'Time to wind down, {name}. Screens off and lights out by 11:30 for a full 8 hours. Recovery is where the growth happens.',
    },
  ],

  dates: {
    // One-off texts go here, e.g. a test or a check-in call:
    // '2026-12-05': [{ time: '08:00', text: 'Check-in call with Omar at 12:00 today, {name}. Have your numbers ready.' }],
  },

  // Turn this on to have Claude write the morning text from the site instead of the 7:30 one above.
  // ai: { time: '07:30', notes: 'Trader on Central time. Gaining weight, goal 165.', fallback: 'Good morning, {name}. Sun at 7:40, then attack the plan.' },
};
