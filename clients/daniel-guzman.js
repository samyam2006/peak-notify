// Daniel Guzman (euphonious-elf site, not the other Daniel). Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Pacific time, Palmdale/Lancaster. Works 12:30 to 9:30 PM Mon to Fri. Planet Fitness East after work Mon/Tue/Thu,
// weekends at 10:30. 935 Detail (his detailing business) build hour 9:45 every weekday, door knocking Saturday.
// Lights out midnight, up at 9. Check-in Sunday morning, the group call Sunday 5 PM his time.
// Blood draws on Dec 5, Jan 2 and Jan 30, on waking, fasted.
// Add his cell number (phone) and the texts start.

const HOLIDAYS = ['2026-12-25', '2027-01-01'];
const DRAWS = ['2026-12-05', '2027-01-02', '2027-01-30'];

export default {
  slug: 'daniel-guzman',
  name: 'Daniel',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Los_Angeles',
  site: 'https://euphonious-elf-9b431a.netlify.app/daniel/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '09:00',
      days: 'daily',
      text: [
        'Good morning, {name}. Phone stays across the room. A big glass of water, then ten minutes of sun with the ducks.',
        '{name}, up at 9. Water first, then outside, no sunglasses. Four eggs and rice for breakfast.',
      ],
    },

    // 935 Detail build hour.
    { time: '09:40', days: 'mon', except: HOLIDAYS, text: '935 Detail until 10:45: cut last weekend\'s car in CapCut, the before and after, and post it.' },
    { time: '09:40', days: 'tue', except: HOLIDAYS, text: '935 Detail until 10:45: ten texts to ten people who drive, by name. Every message is a possible booking.' },
    { time: '09:40', days: 'wed', except: HOLIDAYS, text: '935 Detail until 10:45: post the process clip and send the review link. Build the proof.' },
    { time: '09:40', days: 'thu', except: HOLIDAYS, text: "935 Detail until 10:45: confirm Saturday's cars. The address, the car, the time." },
    { time: '09:40', days: 'fri', except: HOLIDAYS, text: '935 Detail until 10:45: load out. Towels washed, bottles mixed, batteries charged.' },

    {
      time: '12:00',
      days: 'weekdays',
      except: HOLIDAYS,
      text: 'Eat the car box in the lot before you clock in at 12:30: beef and rice from the food jar.',
    },

    // After the shift.
    { time: '21:25', days: 'mon', except: HOLIDAYS, text: 'Clock out. Sip the Mix on the drive, then PF East. Session C: shoulders and arms. Plate right after.' },
    { time: '21:25', days: 'tue', except: HOLIDAYS, text: 'Clock out, {name}. The Mix on the drive, then Session D: the paused bench, then the back.' },
    { time: '21:25', days: 'thu', except: HOLIDAYS, text: 'Clock out. PF East for Session E: leg machines, short, then the ab roller. Plate right after.' },
    { time: '21:25', days: 'wed', except: HOLIDAYS, text: 'Clock out, straight home. The home plate, then 25 minutes of prep for Thursday and Friday.' },
    { time: '21:25', days: 'fri', except: HOLIDAYS, text: 'Clock out, straight home. The drive thru is not on the way. The home plate, then enjoy your night.' },

    // Weekends.
    { time: '09:55', days: 'sat', text: 'The Mix at 10, Session A at 10:30: the bench, heavy. Then the store and the weekend plate.' },
    { time: '13:35', days: 'sat', text: '935: the doors until 4:25, before the light goes. Fifty doors with the before and after. Go get the bookings.' },
    { time: '09:35', days: 'sun', text: 'Check-in at 9:40: weight, tape, the week. Send it to Omar, then Session B at 10:30.' },
    { time: '16:55', days: 'sun', text: 'Group call at 5 your time, {name}. Headphones in, wherever you are.' },
    { time: '21:40', days: 'sun', text: 'Prep for Monday to Wednesday at 9:45. The home plate, then wind down.' },

    {
      time: '23:25',
      days: 'daily',
      text: [
        'Wind down at 11:30: shower, phone on the charger across the room, heater off. Lights out at midnight.',
        'Lights out at midnight, {name}. Black and cold, nine hours to 9. Recovery is part of the work.',
      ],
    },
  ],

  dates: Object.fromEntries(
    DRAWS.map((d) => [d, [{ time: '08:55', text: 'Blood draw this morning, {name}. Do it on waking, fasted. Water is fine. Sit down for it.' }]]),
  ),
};
