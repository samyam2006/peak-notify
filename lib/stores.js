// Netlify Blobs stores. Zero config on Netlify: the credentials are injected for you.
//   sent     one record per scheduled text (status, body, Twilio SID, delivery result)
//   replies  texts your clients send back
//   signups  sign-ups from /join: phone/<digits> is the latest per number, log/... keeps every submission
//   state    small flags: welcomed/<digits> (got the first text), optout/<digits> (replied STOP)

import { getStore } from '@netlify/blobs';

export function openStores() {
  const open = (name) => getStore({ name, consistency: 'strong' });
  return { sent: open('sent'), replies: open('replies'), signups: open('signups'), state: open('state') };
}
