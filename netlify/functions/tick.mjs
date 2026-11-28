// Runs every 5 minutes (UTC cron, but every client is scheduled in their own time zone).
// Sends whatever is due and records it, so nothing goes out twice.

import clients from '../../clients/index.js';
import { runTick } from '../../lib/engine.js';
import { openStores } from '../../lib/stores.js';

export default async () => {
  const out = await runTick({ clients, stores: openStores() });
  const sent = out.results.filter((r) => r.status).map((r) => `${r.key}: ${r.status}${r.error ? ` (${r.error})` : ''}`);
  console.log(out.paused ? 'Paused (PAUSED=true).' : sent.length ? sent.join('\n') : 'Nothing due.');
};

export const config = {
  schedule: '*/5 * * * *',
};
