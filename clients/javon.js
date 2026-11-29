// Javon. Built from his plan site's own day schedule (dayPlan, all three shifts), read Nov 28.
// Eastern time, Gardner MA. Works at the mill, shift rotates weekly: days 7-3, then nights 11-7, then evenings 3-11.
// Gaining: 6'3", started 165. Five plates a day. Full body A Mon and Fri, B Wed; incline walk Sat;
// Sunday: back and neck, the prep, check-in, the group call 8 PM Eastern.
//
// CONFIRM WITH OMAR: which shift Javon is on the week of ANCHOR_MONDAY. His site stores this on his phone only.
// Everything below follows the rotation from that week on. If his rotation changes, change ANCHOR and redeploy.

import { addDays } from '../lib/time.js';

const ANCHOR_MONDAY = '2026-11-30';
const ANCHOR_SHIFT = 'days'; // 'days' | 'nights' | 'eves'  <- confirm
const ROTATION = ['days', 'nights', 'eves'];
const WEEKS = 26;

// Texts for each shift. "next: true" marks a text that lands after midnight, so it belongs to the next calendar day.
const SHIFT_TEXTS = {
  days: [
    { time: '05:45', text: ['Good morning, {name}. 5:45, alarm across the room, no snooze. Plate 1: the eggs, six minutes in the cast iron.', '{name}, up at 5:45. Eggs, banana and milk before you leave at 6:40. Strong start, strong shift.'] },
    { time: '10:25', text: 'Plate 2 at 10:30, the beef bowl, while the machine runs. Psyllium fifteen minutes before.' },
    { time: '15:10', days: 'mon,fri', text: 'Off the machine. Twenty minutes outside with the prayers, then Full body A at 3:45. Top set on the tripod.' },
    { time: '15:10', days: 'wed', text: 'Off the machine. Twenty minutes outside with the prayers, then Full body B at 3:45. Every set logged.' },
    { time: '15:10', days: 'tue,thu', text: 'Off the machine, {name}. Twenty minutes outside in whatever sun is left, with the prayers.' },
    { time: '15:10', days: 'sat', text: 'Off the machine. Incline walk at 3:45 at Planet Fitness: 25 minutes at a pace you can talk through.' },
    { time: '17:10', days: 'mon,tue,wed,thu,fri,sat', text: 'Plate 4 at 5:15: the steak, cast iron, potatoes. Inside an hour of the last set.' },
    { time: '17:55', days: 'sun', text: 'The prep at 6, two hours: five pounds of beef, the thighs. Check-in at 7:50, group call at 8.' },
    { time: '20:10', text: ['Lamp and book at 8:15, phone on the charger outside the room. Plate 5 with magnesium. Lights out 9:15.', 'Overhead lights off, {name}. Twenty minutes of the book, milk and honey, lights out 9:15.'] },
  ],
  eves: [
    { time: '08:15', text: ['Good morning, {name}. Ten minutes outside in the light, no sunglasses. Then Plate 1, the eggs.', '{name}, up at 8:15. The light first, then the eggs. Training comes before the shift this week.'] },
    { time: '10:25', days: 'mon,fri', text: 'Full body A at 10:30. The pre workout plate is in. Every set logged, top set on the tripod.' },
    { time: '10:25', days: 'wed', text: 'Full body B at 10:30, {name}. Every set logged. Plate 2 within the hour after.' },
    { time: '10:25', days: 'sat', text: 'Incline walk at 10:30: 25 minutes at a pace you can talk through. Plate 2 at noon.' },
    { time: '09:00', days: 'sun', text: 'Mass at 9:15, {name}. Then the back and neck, Plate 2 and the prep before the shift.' },
    { time: '14:10', text: 'Plate 3 at 2:15 before you leave. The bag: the steak, the yogurt, the bottle. Shift at 3.' },
    { time: '18:25', text: 'Plate 4 at 6:30 at the mill, reheated, lid cracked. Psyllium fifteen minutes before.' },
    { time: '23:05', text: 'Home. The computer stays off tonight. Shower, Plate 5 with magnesium, lights out by midnight.' },
  ],
  nights: [
    { time: '16:00', text: ['Good afternoon, {name}. Up at 4, ten minutes in the light, then Plate 1, the eggs.', '{name}, 4 PM is your morning this week. Light, eggs, then training at 5:30.'] },
    { time: '17:25', days: 'mon,fri', text: 'Full body A at 5:30. Pre workout plate is in. Top set on the tripod.' },
    { time: '17:25', days: 'wed', text: 'Full body B at 5:30, {name}. Every set logged.' },
    { time: '17:25', days: 'sat', text: 'Incline walk at 5:30: 25 minutes, a pace you can talk through.' },
    { time: '16:50', days: 'sun', text: 'Mass at 5, then the back and neck. Prep at 7:30, group call at 8, check-in at 9:30.' },
    { time: '21:40', text: 'Plate 3 at 9:45, then pack the bag. Out the door at 10:40 for the 11 o\'clock shift.' },
    { time: '01:55', next: true, text: 'Plate 4 at 2, at the mill. The lap every hour, water with salt. Stay sharp, {name}.' },
    { time: '07:00', next: true, text: 'Off the machine. Sunglasses on for the drive home. Plate 5, then blackout, mask, fan. Lights out at 8.' },
  ],
};

function rotationTexts() {
  const start = ROTATION.indexOf(ANCHOR_SHIFT);
  const out = [];
  for (let w = 0; w < WEEKS; w++) {
    const monday = addDays(ANCHOR_MONDAY, 7 * w);
    const shift = ROTATION[(start + w) % ROTATION.length];
    for (const { next, ...t } of SHIFT_TEXTS[shift]) {
      // An after-midnight text belongs to the shift that started the evening before, so it runs Tue to Sun.
      // (The Monday after a night week is the changeover day and already gets the next week's texts.)
      const from = next ? addDays(monday, 1) : monday;
      const until = addDays(monday, 6);
      out.push({ ...t, id: `${shift}-${w}-${t.time.replace(':', '')}-${t.days || 'all'}`.replace(/,/g, ''), from, until });
    }
  }
  return out;
}

export default {
  slug: 'javon',
  name: 'Javon',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://monumental-sorbet-fac9af.netlify.app/',
  start: '2026-11-16',
  end: null,
  active: true,

  daily: rotationTexts(),

  dates: {},
};
