import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { BlobsServer } from '@netlify/blobs/server';

/** A real local Netlify Blobs server, wired up the same way Netlify wires functions. */
export async function startBlobs() {
  const directory = await mkdtemp(join(tmpdir(), 'blobs-'));
  const token = 'test-token';
  const server = new BlobsServer({ directory, token });
  const { port } = await server.start();
  const url = `http://localhost:${port}`;
  process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: url, uncachedEdgeURL: url, siteID: 'site-1', token })).toString('base64');
  return { stop: () => server.stop() };
}

/** Fake Twilio REST API that records every request. */
export async function startFakeTwilio() {
  const calls = [];
  let failNext = 0;
  const server = createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      calls.push({ method: req.method, url: req.url, auth: req.headers.authorization, form: Object.fromEntries(new URLSearchParams(raw)) });
      res.setHeader('Content-Type', 'application/json');
      if (failNext > 0) {
        failNext--;
        res.statusCode = 400;
        return res.end(JSON.stringify({ code: 21211, message: "The 'To' number is not a valid phone number." }));
      }
      res.statusCode = 201;
      res.end(JSON.stringify({ sid: `SM${String(calls.length).padStart(32, '0')}`, status: 'queued' }));
    });
  });
  await new Promise((r) => server.listen(0, r));
  process.env.TWILIO_API_BASE = `http://localhost:${server.address().port}`;
  return { calls, failNext: (n) => (failNext = n), stop: () => new Promise((r) => server.close(r)) };
}

export const client = (over = {}) => ({
  slug: 'jane',
  name: 'Jane',
  phone: '+15555550100',
  timezone: 'America/Chicago',
  site: 'https://jane.example.com',
  start: '2026-11-16',
  daily: [
    { time: '07:30', text: 'Up. Step at 7:40.' },
    { time: '10:50', days: 'weekdays', text: 'Session at 11.', except: ['2026-11-26'] },
    { time: '23:55', text: 'Lights out.' },
  ],
  dates: { '2026-11-22': [{ time: '07:30', text: 'Kit first.' }] },
  ...over,
});

/** UTC instant for a wall-clock time in Chicago in November 2026 (CST, UTC-6). */
export const chicago = (ymd, hhmm) => new Date(`${ymd}T${hhmm}:00-06:00`);
