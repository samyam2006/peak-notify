// npm run check: validates every client file. Exits non-zero if anything is wrong.

import clients from '../clients/index.js';
import { checkClient } from '../lib/schedule.js';

const slugs = clients.map((c) => c.slug);
const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
const phones = clients.map((c) => c.phone);
const dupePhones = phones.filter((p, i) => phones.indexOf(p) !== i && !p.includes('X'));
const problems = [
  ...clients.flatMap(checkClient),
  ...dupes.map((s) => `slug "${s}" is used twice`),
  ...dupePhones.map((p) => `phone ${p} is used by two clients`),
];

if (problems.length) {
  console.log(`${problems.length} problem(s). Clients with problems are skipped, nothing is sent to them:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`All ${clients.length} client file(s) look good.`);
