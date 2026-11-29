// Rueben (inspiring-figolla site, code 85; not Ruben on idyllic-heliotrope). Built from his plan site's own day schedule
// (dayPlan, "base" mode), read Nov 28.
// BRISBANE, AUSTRALIA (Australia/Brisbane, no daylight saving). Australian Army: PT at 7, the DTP, knock off at 2 (Fri 12).
// Needs a +61 number, Twilio geo permissions for Australia, and the sign-up page only takes US numbers today.
// Gym 3:15 Mon (A), Wed (B), Thu (C), Sat 8:45 (D). The build (side hustle) after the gym. FaceTime with his wife 8:45 PM.
// Sunday: the scale, check-in, church, Milton Markets, the cook. Goal 83 to 85 kg.
// His site has field, leave and course modes. On those weeks, pause him (active: false) or add the dates to skip.
// Add his cell number (phone) and the texts start.

const NO_WORK = ['2026-12-25', '2026-12-26', '2026-12-31', '2027-01-01', '2027-01-26'];

export default {
  slug: 'rueben',
  name: 'Rueben',
  phone: '+61XXXXXXXXX',
  timezone: 'Australia/Brisbane',
  site: 'https://inspiring-figolla-7725b4.netlify.app/',
  start: '2026-11-23',
  end: null,
  active: true,
  skip: [],

  daily: [
    {
      time: '06:00',
      days: 'weekdays',
      except: NO_WORK,
      text: [
        'Good morning, {name}. 6 AM, no snooze. The juice and a full glass of water, then out the door for PT at 7.',
        '{name}, up at 6. Juice, water, the good morning call while you get ready. PT at 7, breakfast right after.',
      ],
    },
    {
      time: '14:00',
      days: 'mon,tue,wed,thu',
      except: NO_WORK,
      text: 'Knock off. The next fifteen minutes decide the afternoon: the knock off plate in the kitchen, before the couch or the phone.',
    },
    { time: '15:10', days: 'mon', except: NO_WORK, text: 'Gym at 3:15: Session A, upper, the press. Then an hour on the build, straight in from the gym.' },
    { time: '15:10', days: 'wed', except: NO_WORK, text: 'Gym at 3:15: Session B, lower, the base. Every set logged. Then the build.' },
    { time: '15:10', days: 'thu', except: NO_WORK, text: 'Gym at 3:15: Session C, upper, the pull. Then an hour on the build.' },
    { time: '14:50', days: 'tue', except: NO_WORK, text: 'The cook at 2:55, one hour: 1 kg of mince with onion, garlic and mushrooms. Then the build.' },
    { time: '11:55', days: 'fri', except: NO_WORK, text: 'Early mark at 12. Lunch at home, then the afternoon is yours: the pool or the lake with the boys.' },
    {
      time: '17:25',
      days: 'mon,tue,wed,thu,fri,sun',
      text: 'Dinner at 5:30, cooked fresh: 250 g of steak, lamb or thighs, potatoes or rice, the vegetables. Walk after.',
    },
    {
      time: '20:40',
      days: 'sun,mon,tue,wed,thu',
      text: 'Recap on paper, then FaceTime with your wife at 8:45. Talk now, not after lights out. Lights out 9:30.',
    },
    {
      time: '21:10',
      days: 'fri,sat',
      text: 'FaceTime with your wife at 9:15, {name}. Lights out at 10.',
    },

    // Weekend.
    { time: '06:30', days: 'sat', text: 'Saturday, {name}. The juice, the water, breakfast at 7:15. Session D, the engine, at 8:45.' },
    { time: '17:55', days: 'sat', text: 'The barbie at 6: steak, lamb, chicken, a potato and a salad. Protein first.' },
    { time: '06:30', days: 'sun', text: 'Sunday, {name}. Bathroom, the scale, the tape at the belly button. Check-in to Omar at 6:45, church at 8.' },
    { time: '11:10', days: 'sun', text: 'The cook at 11:15 after Milton Markets. One hour sets up the whole week.' },
  ],

  dates: {},
};
