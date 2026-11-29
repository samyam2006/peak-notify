// CJ. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Mountain time (Westminster, CO). Shift Mon to Fri 2:30 PM to 1 AM, respirator work; side welding business.
// Up 10:30 AM (Sun 8:30), prayer first. 24 Hour Fitness at noon Mon/Tue/Thu, Sat 11:30. The cook Wed, business hour Fri.
// Started 235 lb, waist 45. Goal 215 by day 84, 185 in twelve months.
// Sun: church at 10, check-in at 4, the group call at 6 PM his time.
// Times after midnight are on the next calendar day: Monday's late plate is a Tuesday 01:40 text.
// Add his cell number (phone) and the texts start.

const NO_SHIFT = ['2026-12-25', '2027-01-01'];
const NO_SHIFT_NIGHT = ['2026-12-26', '2027-01-02'];

export default {
  slug: 'cj',
  name: 'CJ',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Denver',
  site: 'https://wonderful-chebakia-cb7465.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: [
    {
      time: '10:30',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Good morning, {name}. Standing when the alarm stops. Prayer first, then salt water and the porch.',
        '{name}, 10:30. Prayer, a big glass of salt water, then the twenty minute walk. No reels.',
      ],
    },
    {
      time: '08:30',
      days: 'sun',
      text: 'Sunday, {name}. Prayer, salt water, the walk, breakfast. Church at 10.',
    },

    // Training and the midday hour.
    { time: '11:40', days: 'mon', text: '24 Hour at noon. Session A, upper, the bench. Fifty minutes, every set logged. Each one moves you toward 215.' },
    { time: '11:40', days: 'tue', text: 'Session B at noon: lower, the squat pattern. Legs, hips, core. Log the top set, {name}.' },
    { time: '11:40', days: 'thu', text: 'Session C at noon: upper, the press and the pull. Fifty minutes of focused work.' },
    { time: '11:10', days: 'sat', text: 'Session D at 11:30, {name}: the deadlift, the glutes, then the stairs. Big plate within the hour after.' },
    { time: '11:40', days: 'wed', text: 'The cook at 11:45: one hour, five pounds of beef in the cast iron. This hour sets up your whole week.' },
    { time: '11:40', days: 'fri', text: 'The business hour at 11:45: side welding. Post the last job and answer every message.' },

    {
      time: '13:10',
      days: 'weekdays',
      except: NO_SHIFT,
      text: [
        'The pre shift plate at 1:15, the biggest of the day: 7 oz of beef with rice. Pack the lunch bag before you leave at 1:50.',
        'Pre shift plate at 1:15, {name}. Sit down and eat it. Two containers and two pieces of fruit go in the bag.',
      ],
    },
    {
      time: '19:25',
      days: 'weekdays',
      except: NO_SHIFT,
      text: 'Lunch at 7:30: heat the container in the convection oven and sit down. Then ten minutes on your feet outside.',
    },
    {
      time: '01:40',
      days: 'tue,wed,thu,fri,sat',
      except: NO_SHIFT_NIGHT,
      text: [
        'Home, {name}. Heat the late plate and eat it at the table. Screens off at 2, lights out 2:30.',
        'Good shift. Late plate at the table, not a drive thru. Phone on the charger at 2, lights out 2:30.',
      ],
    },

    // Weekend.
    {
      time: '18:55',
      days: 'sat',
      text: 'Plate night at 7: one meal out with people. Four carne asada tacos, protein first. Enjoy it, then back on plan.',
    },
    {
      time: '23:55',
      days: 'sat',
      text: 'Screens off at midnight, {name}. Lights out 12:30. Church in the morning.',
    },
    {
      time: '15:55',
      days: 'sun',
      text: 'Fruit and biltong at 4, then ten minutes on your check-in to Omar. Group call at 6 your time.',
    },
    {
      time: '00:55',
      days: 'mon',
      text: 'Screens off at 1, lights out 1:30. A new week starts at 10:30, {name}.',
    },
  ],

  dates: {},
};
