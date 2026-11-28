// Print every text each client will get, without sending anything.
//   npm run preview                         today, all clients
//   npm run preview -- --days 7             the next week
//   npm run preview -- --date 2026-11-22 --client the-cook

import clients from '../clients/index.js';
import { checkClient, messagesForDate } from '../lib/schedule.js';
import { renderMessage, segments } from '../lib/render.js';
import { withBrand } from '../lib/brand.js';
import { addDays, localNow, prettyTime, weekdayName } from '../lib/time.js';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const days = Number(args.days || 1);
const list = clients.filter((c) => !args.client || c.slug === args.client);
if (!list.length) {
  console.error(`No client "${args.client}". Slugs: ${clients.map((c) => c.slug).join(', ')}`);
  process.exit(1);
}

let total = 0;
for (const c of list) {
  const problems = checkClient(c);
  const start = args.date || localNow(new Date(), c.timezone).ymd;
  console.log(`\n=== ${c.name} (${c.slug}) · ${c.timezone}`);
  if (problems.length) console.log(`  !! Won't send until fixed:\n  - ${problems.join('\n  - ')}`);
  for (let i = 0; i < days; i++) {
    const ymd = addDays(start, i);
    const msgs = messagesForDate(c, ymd);
    console.log(`\n  ${weekdayName(ymd)} ${ymd}${msgs.length ? '' : '  (nothing)'}`);
    for (const m of msgs) {
      const text = m.kind === 'ai' ? `[Claude writes this from ${c.site}]` : withBrand(renderMessage(m, c, ymd));
      const seg = m.kind === 'ai' ? '' : (() => {
        const s = segments(text);
        total += s.count;
        return `  (${s.count} SMS${s.encoding === 'UCS-2' ? ', UCS-2: has a character that makes it pricier' : ''})`;
      })();
      console.log(`  ${prettyTime(m.time).padStart(8)}  ${text}${seg}`);
    }
  }
}
console.log(`\n${total} SMS segments in this preview (AI texts not counted).`);
