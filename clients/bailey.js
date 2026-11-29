// Bailey. Built from the plan site's own day schedule (dayBlocks), read Nov 28.
// Mountain time. Night shift Mon to Fri, 3 PM to 1 AM. Up at 1 PM, in bed 3:30 to 4 AM.
// Lifts Mon, Wed and Sat nights after the shift (Sat at midnight). Sat: errands, the evening off.
// Sun: prep at 3, check-in 5:30, the group call at 6.
// Times after midnight are on the NEXT calendar day here: Monday night's 1 AM gym text is a Tuesday 00:55 text.
// Add the cell number (phone) and the texts start.

export default {
  slug: 'bailey',
  name: 'Bailey',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/Denver',
  site: 'https://sparkly-brioche-bad7ca.netlify.app/',
  start: '2026-11-02',
  end: null,
  active: true,

  daily: [
    {
      time: '12:55',
      days: 'daily',
      text: [
        'Good afternoon, {name}. Up at 1, first alarm. 20 oz water with electrolytes and creatine, then 10 to 20 minutes of sun.',
        '{name}, 1 PM is your sunrise. Feet on the floor, water and creatine, then get outside. Same window every day.',
      ],
    },

    // Shift days.
    {
      time: '14:25',
      days: 'weekdays',
      text: 'Pack the cooler before the 3:00 shift: the container, sourdough and PB, juice, Oikos. The gas station stays in the rearview.',
    },
    {
      time: '18:25',
      days: 'weekdays',
      text: 'Break at 6:30, {name}. The container: chicken, rice, broccoli. Refill the jug.',
    },
    {
      time: '22:55',
      days: 'mon,wed',
      text: 'Pre workout at 11: sourdough and peanut butter on the second break. Training straight after the shift tonight.',
    },

    // After Monday and Wednesday shifts (so Tuesday and Thursday on the calendar): the gym.
    {
      time: '00:55',
      days: 'tue,thu',
      text: 'Off shift. Straight to the gym, the bag is in the car. Heavy first, then failure. Oikos and the banana within 30 minutes.',
    },
    {
      time: '03:10',
      days: 'tue,thu',
      text: 'Fish and greens for the last plate, then 400 mg magnesium. Curtains shut, mask on. In bed by 4.',
    },

    // After Tuesday, Thursday and Friday shifts: no gym.
    {
      time: '01:25',
      days: 'wed,fri,sat',
      text: 'Off shift, {name}. Last plate at 1:30: fish and greens. Shower, stretch, no screens the last 30 minutes. In bed by 3:30.',
    },

    // Saturday.
    {
      time: '14:30',
      days: 'sat',
      text: 'Errands today. Dakota Butcher closes at 7, so get there first. The container, doubled, at 5.',
    },
    {
      time: '22:25',
      days: 'sat',
      text: 'Pre workout at 10:30, the big one: two slices of sourdough, PB, a banana, honey. Train at midnight.',
    },
    {
      time: '03:40',
      days: 'sun',
      text: 'Magnesium and lights down, {name}. In bed by 4. Great work this week.',
    },

    // Sunday.
    {
      time: '14:55',
      days: 'sun',
      text: 'Prep at 3, two hours: rice on, chicken in the air fryer, bison in the pan, broccoli. Set up the whole week.',
    },
    {
      time: '17:25',
      days: 'sun',
      text: 'Check in to Omar at 5:30, then the group call at 6. Camera on, say one thing.',
    },
    {
      time: '03:10',
      days: 'mon',
      text: 'Magnesium at 3:15, in bed by 3:30. The shift is at 3 this afternoon, and the cooler is already half packed.',
    },
  ],

  dates: {},
};
