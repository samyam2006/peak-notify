// Mike. Built from his plan site's own day schedule (dayPlan), read Nov 28.
// Eastern time, Columbus OH. Up for Fajr. Route driver Mon to Sat, 8:00 to 4:30, about ten miles on foot.
// The Underground at 8 PM Mon (A, cleans and squat) and Thu (B, bench and shoulders). The block (book, 614 DMs) Tue/Wed/Fri.
// Saturday night out with the homies. Sunday: the long run (half marathon build), the halal butcher, prep, the Browns,
// the reset, the group call at 8. Started 215, goal 195. Prayer times move, so these texts don't state them.
// Add his cell number (phone) and the texts start.

const NO_ROUTE = ['2026-12-25', '2027-01-01', '2027-01-18'];

export default {
  slug: 'mike',
  name: 'Mike',
  phone: '+1XXXXXXXXXX',
  timezone: 'America/New_York',
  site: 'https://luxury-empanada-86e321.netlify.app/',
  start: '2026-11-09',
  end: null,
  active: true,

  daily: [
    {
      time: '06:05',
      days: 'mon,tue,wed,thu,fri,sat',
      text: [
        'Good morning, {name}. Up for Fajr, standing when it rings. Water with salt, then five minutes for your back.',
        '{name}, Fajr first. Then water, the floor, the dog, and four eggs before you pack the van.',
      ],
    },
    {
      time: '12:10',
      days: 'mon,tue,wed,thu,fri,sat',
      except: NO_ROUTE,
      text: [
        'Lunch at 12:15, sitting down in the van. The jar is still hot. Eat all of it, then keep the bottle going.',
        'Halfway through the route, {name}. Thirty minutes, the hot jar, sitting down. Refuel for the afternoon.',
      ],
    },
    {
      time: '17:15',
      days: 'mon,tue,wed,thu,fri,sat',
      text: 'The plate at 5:20: eight ounces of steak, salmon or thighs, a cup and a half of rice. Every plate moves you toward 195.',
    },
    { time: '19:25', days: 'mon', text: 'Three dates and a banana now. The Underground at 8: Session A, cleans and the squat. Film the top set.' },
    { time: '19:25', days: 'thu', text: 'Dates and a banana now. The Underground at 8: Session B, bench and shoulders. Film the top set.' },
    { time: '21:55', days: 'mon,thu', text: 'Home from the Underground. Phone on the kitchen charger at 10, lights out 10:30.' },
    {
      time: '18:35',
      days: 'tue,wed,fri',
      text: 'The block at 6:40: forty five minutes at the table. The book, the 614 DMs, the clips sent.',
    },
    {
      time: '20:55',
      days: 'tue,wed,fri',
      text: 'Glasses on at 9, red bulbs on. Last call: yogurt, honey, berries. Phone in the kitchen at 9:30, lights out 10.',
    },
    {
      time: '19:55',
      days: 'sat',
      text: 'Out with the homies at 8. Sparkling water with lime or a ginger beer. Lights out by 11, {name}.',
    },

    // Sunday.
    { time: '06:10', days: 'sun', text: 'Sunday, {name}. Fajr, water, five minutes for your back. The long run at 8.' },
    { time: '07:55', days: 'sun', text: 'The long run at 8, at a pace you can talk at. Every mile builds toward the half marathon.' },
    { time: '10:25', days: 'sun', text: 'The shop at 10:30: the halal butcher first, then the store with the list. Prep at 11:45.' },
    { time: '16:40', days: 'sun', text: 'The Sunday reset at 4:45: send your check-in to Omar on Telegram. Group call at 8, camera on.' },
    { time: '21:25', days: 'sun', text: 'Phone in the kitchen at 9:30, lights out 10. A new route week starts tomorrow.' },
  ],

  dates: {},
};
