// Jacob Newlin (cheerful-duckanoo site, not the other Jacob). Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Eastern time, Hatboro PA. Day one is Mon Nov 30. Site work 7:00 to 2:50, up at 6, prayer first.
// Class Mon and Thu 5 to 8 PM (dinner from the food jar before). Fusion at 3:20 Tue/Wed/Fri, Sat 9:45, Sun 7:45.
// The McGill three for his back every night, Bible under red light, lights out 10 (Fri and Sat 11).
// Gaining: started 190, goal 200 by day 84, 220 to 230 long term. Check-in and the cook Sunday, group call Sunday 8 PM.
// Add his cell number (phone) and the texts start.

const OFF_DAYS = ['2026-12-25', '2027-01-01'];
const NO_CLASS = ['2026-12-24', '2026-12-31', '2026-12-25', '2027-01-01'];

export default {
  slug: 'jacob-newlin',
  name: 'Jacob',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://cheerful-duckanoo-703e91.netlify.app/',
  start: '2026-11-30',
  end: null,
  active: true,

  daily: [
    {
      time: '06:00',
      days: 'weekdays',
      except: OFF_DAYS,
      text: [
        'Good morning, {name}. 6 AM, standing. Water with salt and two minutes of prayer, then the bowl.',
        '{name}, up and standing. Prayer, salt water, the bowl in ninety seconds. Acts in your ears on the drive.',
      ],
    },
    {
      time: '10:25',
      days: 'weekdays',
      except: OFF_DAYS,
      text: 'Lunch at 10:30, the big plate. Lid off, sit down, eat all of it. Then ten minutes walking in the sun.',
    },

    // School nights.
    {
      time: '15:10',
      days: 'mon,thu',
      except: NO_CLASS,
      text: 'Dinner from the food jar at 3:15. Then an hour on the build or the homework. Class 5 to 8, the jug with you.',
    },
    {
      time: '20:15',
      days: 'mon,thu',
      except: NO_CLASS,
      text: 'Home from class. The night plate: 3 eggs in butter, 12 oz whole milk, fruit. Every feed counts toward 200.',
    },

    // Training days.
    { time: '14:50', days: 'tue', except: OFF_DAYS, text: 'Knock off. Chocolate milk in the truck, then Fusion at 3:20: Session A, upper, chest and lats.' },
    { time: '14:50', days: 'wed', except: OFF_DAYS, text: 'Knock off, {name}. Chocolate milk in the truck, then Session B at 3:20: legs, the quads.' },
    { time: '14:50', days: 'fri', except: OFF_DAYS, text: 'Knock off. Chocolate milk, then Session C at 3:20: pull. Write down the top sets.' },
    {
      time: '16:55',
      days: 'tue,wed,fri',
      text: 'Dinner at 5: about 12 oz of sirloin in the cast iron. Ten minute walk after, then the build.',
    },

    // Nights.
    {
      time: '21:10',
      days: 'sun,mon,tue,wed,thu',
      text: [
        'The McGill three at 9:15: curl up, side plank, bird dog. Phone in the hall at 9:30. Lights out at 10.',
        '{name}, five minutes for your back, then the phone goes in the hall. The Bible under red light, lights out 10.',
      ],
    },
    {
      time: '22:10',
      days: 'fri,sat',
      text: 'The McGill three at 10:15, phone in the hall at 10:30, the Bible under red light. Lights out at 11.',
    },

    // Weekend.
    {
      time: '08:00',
      days: 'sat',
      text: 'Saturday, {name}. Water, salt, prayer. Breakfast at 8:15, then Session D at 9:45: push, shoulders first.',
    },
    {
      time: '12:55',
      days: 'sat',
      text: 'An hour on the build at 1, {name}. One lane, real work: the store, the product, the outreach.',
    },
    {
      time: '07:00',
      days: 'sun',
      text: 'Sunday, {name}. Bathroom, then the scale and the waist at the belly button. Prayer, then Session E at 7:45.',
    },
    {
      time: '09:40',
      days: 'sun',
      text: 'Check-in at 9:45, then the cook at 10:30. Set up the whole week.',
    },
    {
      time: '19:55',
      days: 'sun',
      text: 'Group call at 8, {name}. Camera on, notebook out.',
    },
  ],

  dates: {
    '2026-12-04': [{ time: '12:00', text: 'Today is the deadline to book a new primary care doctor through your union insurance: a physical and the full panel.' }],
    '2026-12-13': [{ time: '12:00', text: 'Pick the lane today, {name}: one money lane, written on page one of the notebook, sent to Omar. Just one.' }],
  },
};
