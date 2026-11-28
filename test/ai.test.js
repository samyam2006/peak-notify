import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { fetchPlanText, writeMorningText } from '../lib/ai.js';
import { client } from './helpers.js';

let server, base, lastRequest, reply;
before(async () => {
  server = createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      if (req.url === '/plan') {
        res.setHeader('Content-Type', 'text/html');
        return res.end(`<!doctype html><html><head><style>body{color:red}</style></head><body>
          <h1>THE COOK</h1><p>An hour. Five pounds of beef &amp; a tray of thighs.</p><svg><path d="M0 0"/></svg>
          <script>const DAYS=[{id:'mon',blocks:[{s:'3:30 PM',t:'The cook'}]}]</script></body></html>`);
      }
      if (req.url === '/v1/messages') {
        lastRequest = { headers: req.headers, body: JSON.parse(raw) };
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ content: [{ type: 'text', text: reply }] }));
      }
      res.statusCode = 404;
      res.end();
    });
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
  process.env.ANTHROPIC_API_KEY = 'sk-test';
  process.env.ANTHROPIC_BASE_URL = base;
});
after(() => new Promise((r) => server.close(r)));

test('plan text keeps the words and the script data, drops styles and svg', async () => {
  const text = await fetchPlanText(`${base}/plan`);
  assert.match(text, /THE COOK/);
  assert.match(text, /beef & a tray/);
  assert.match(text, /s:'3:30 PM',t:'The cook'/);
  assert.doesNotMatch(text, /color:red|path d=/);
});

test('morning text request carries the date, program day, notes and plan', async () => {
  reply = 'The cook at 3:30. Five pounds, the thighs, into glass by 4:30.';
  const c = client({ site: `${base}/plan`, ai: { time: '07:00', notes: 'Blunt.' } });
  const text = await writeMorningText(c, '2026-11-16');
  assert.equal(text, reply);
  assert.equal(lastRequest.headers['x-api-key'], 'sk-test');
  assert.equal(lastRequest.headers['anthropic-version'], '2023-06-01');
  assert.equal(lastRequest.body.model, 'claude-sonnet-5-5');
  const content = lastRequest.body.messages[0].content;
  assert.match(content, /Today is Monday, Nov 16 \(2026-11-16\), time zone America\/Chicago\./);
  assert.match(content, /week 1, day 1/);
  assert.match(content, /Coach's notes: Blunt\./);
  assert.match(content, /<plan>[\s\S]*THE COOK[\s\S]*<\/plan>/);
});

test('long or fancy AI output is cleaned and clipped to SMS size', async () => {
  reply = 'Kit first — fasted, before coffee. ' + 'Then the step at 7:40 with no glasses on. '.repeat(10);
  const text = await writeMorningText(client({ site: `${base}/plan`, ai: { time: '07:00' } }), '2026-11-22');
  assert.ok(text.length <= 320, `length ${text.length}`);
  assert.ok(text.startsWith('Kit first - fasted'));
  assert.ok(text.endsWith('.'));
});
