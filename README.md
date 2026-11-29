# peak-notify

This sends 1PercentSociety's coaching clients daily texts through Twilio. Each client has their own schedule, set in their own time zone. It runs as its own Netlify project, `1percentsociety-texts`, separate from the client plan sites and from Omar's website.

- **Scheduled texts.** You write each client's texts and times in one file per client: wake-up, the session, the cook, lights out, and one-off dates like a test kit.
- **AI morning text (optional).** Each morning Claude reads the client's plan site and writes that day's text.
- **Omar's website (`omar-site/`)** is the public side: https://omarpalmerfitness.netlify.app with the client sign-up page (`/join`), privacy policy and terms the A2P campaign points to. It's deployed separately, by dropping a zip of that folder into the omarpalmerfitness project on Netlify. Its sign-up form posts to this project's `/api/join` through a proxy line in `omar-site/_redirects`.
- **Texts only go to clients who signed up** on that page and checked the consent box. Each sign-up is saved with the exact wording they agreed to, the time, IP and browser, as proof of consent. Texting START only undoes an earlier STOP.
- **Admin page** at `/admin`. It shows today's texts, which ones were delivered, carrier errors, who has signed up, and replies. It also has a "Send to me" button to test any text.
- **Replies.** When a client texts back, the reply is saved and forwarded to your phone. STOP and START are tracked, and Twilio stops texting anyone who replies STOP.

## 1. Before anything: Twilio registration

US carriers block texts from unregistered business numbers. Twilio still accepts the message, but it never arrives. Pick one:

- **10-digit number:** complete **A2P 10DLC** (Brand + Campaign) in the Twilio console under *Messaging → Regulatory Compliance*. If you have an EIN, register as a business. If you don't, register as a sole proprietor.
- **Toll-free number:** complete **Toll-Free Verification**.

Approval can take days, so start it now. Every client must have agreed to get texts from you. The first text each client receives is a one-time welcome that says who it's from and "Reply STOP to opt out."

## 2. Try it locally

```bash
npm install
npm run check                    # catches bad phone numbers, time zones, times
npm run preview -- --days 7      # every text each client gets this week, nothing sent
npm test
```

## 3. Deploy

In Netlify: **Add new project → Import an existing project → GitHub → peak-notify**. Name the project **`1percentsociety-texts`**: the sign-up form on Omar's site sends to `https://1percentsociety-texts.netlify.app/api/join`. If that name is taken, use another and change the `/api/join` line in `omar-site/_redirects`, then redeploy Omar's site.

Leave the build settings as they are; `netlify.toml` sets them. Scheduled functions only run on the **production** deploy.

### Environment variables (Netlify → Project configuration → Environment variables)

| Variable | Needed | What it is |
|---|---|---|
| `TWILIO_ACCOUNT_SID` | yes | Twilio console home page |
| `TWILIO_AUTH_TOKEN` | yes | Same place. Also used to verify that webhooks really came from Twilio |
| `TWILIO_FROM` | one of these two | Your Twilio number, `+1...` |
| `TWILIO_MESSAGING_SERVICE_SID` | | `MG...` if your number is in a Messaging Service (what A2P registration usually sets up) |
| `ADMIN_KEY` | yes | Any long password (12+ characters) for the admin page |
| `OWNER_PHONE` | recommended | Your cell. Replies get forwarded here, and "Send to me" tests go here |
| `BRAND` | optional | Name every text starts with. Defaults to `1PercentSociety` |
| `REQUIRE_SIGNUP` | optional | Default on: only clients who signed up get texts. `false` turns that off; don't, unless every client agreed some other documented way |
| `BRAND_PREFIX` | optional | `off` stops putting the name at the start of each text |
| `DRY_RUN` | start with `true` | Logs everything on the admin page and sends nothing. Delete it to go live |
| `ANTHROPIC_API_KEY` | only for AI texts | Same kind of key you used for the chatbot |
| `ANTHROPIC_MODEL` | optional | Defaults to `claude-sonnet-5-5` |
| `PUBLIC_URL` | optional | Only if the webhook URL you give Twilio uses a different domain than the site's main URL |
| `PAUSED` | optional | `true` stops all texts |
| `CATCHUP_MINUTES` | optional | How late a text may still go out (default 60) |
| `WELCOME_TEXT` | optional | Custom welcome text, or `off` |

After changing variables, redeploy (Deploys → Trigger deploy).

### Twilio webhook for replies

Twilio console → Messaging → Services → **1PercentSociety coaching texts** → *Integration* → **Send a webhook**, request URL `HTTP POST`:

```
https://1percentsociety-texts.netlify.app/api/sms
```

Delivery reports need no setup. Every text asks Twilio to report back to `/api/sms-status`, and the admin page shows the result.

### Going live

1. Deploy with `DRY_RUN=true`. Open `/admin`, enter your `ADMIN_KEY`, and check every client's day.
2. Click **Send to me** on a few texts to see them on your phone.
3. Once the A2P campaign is approved, delete `DRY_RUN` and redeploy.
4. Send each client https://omarpalmerfitness.netlify.app/join. Their texts start once they sign up; the admin page shows who hasn't yet.

## Business details

The business name, email, texts-per-day limit and consent wording live in `lib/brand.js` and are repeated in Omar's pages in `omar-site/`. Change both together, then redeploy both; `npm test` fails if the consent wording on the sign-up page and in `lib/brand.js` drift apart.

## Adding a client

1. Copy `clients/_template.js` to `clients/their-name.js` and fill it in. The comments explain every field.
2. Add it to `clients/index.js`.
3. Run `npm run check` and `npm run preview -- --client their-name --days 7`.
4. Deploy.

If a client file still has a problem, such as a placeholder phone number, that client is skipped and nobody gets texted by mistake. The admin page lists what's wrong.

`npm test` also checks every client file: at most 6 texts on any day for the next ten weeks (the number the consent text promises), every text one plain SMS, never "supper".

Placeholders you can use in any text: `{name}` `{site}` `{weekday}` `{date}` `{week}` `{day}` and `{until:2026-11-22}`, which becomes "in 6 days", "tomorrow" or "today".

## The current clients

Every file in `clients/` was written from that client's own plan site: the site's day-schedule code was run for each day of a week and the texts follow those times, meals, sessions and goals. Each file's top comment says what the plan is and anything to check. Every phone is a placeholder, so nothing sends until the real cell number goes in.

To turn a client on: put their cell in `phone` (`+1` and ten digits for the US and Canada), deploy, and send them https://omarpalmerfitness.netlify.app/join so they opt in.

Clients that need something extra:

- **Javon** works a weekly rotation (days, nights, evenings). Set `ANCHOR_MONDAY` and `ANCHOR_SHIFT` in `clients/javon.js` to the shift he's on that week. His site only stores it on his phone.
- **Jorge, Eric, Kyale**: their sites let them change a day's shift, or show the same day all week. The texts follow the site's default week; adjust if Omar says otherwise.
- **Bailey, CJ, Daniel, Malachi** work nights, so some texts are after midnight. Those are listed on the next calendar day in their files.
- **Raheem**'s site has no lock; turn the code on in his site settings.

### International clients

Lorenzo and Rueben (Australia), Luis (Germany) and Nick (Colombia) live outside the US. Their files use their own time zones, but before they can get texts:

1. In Twilio, Messaging, Settings, Geo permissions, turn on Australia, Germany and Colombia. Texts to other countries cost more than US texts (check Twilio's pricing page per country).
2. The sign-up page only accepts US numbers, so they can't opt in there yet. Either change the page and `/api/join` to take international numbers, or put them on WhatsApp instead.

## How sending works

- `tick` runs every 5 minutes. Each client's times are in **their** time zone, so 7:30 means 7:30 where they are, including across daylight saving changes.
- A text goes out at the first run at or after its time, so at most 5 minutes late. If runs are delayed, a text can still go out up to `CATCHUP_MINUTES` after its time. After that it's skipped, so nobody gets a 7 AM text at 3 PM.
- Each text is recorded in Netlify Blobs before it's sent, so it can't go out twice. Editing a text's wording after it went out won't resend it. Twilio errors are retried on the next two runs.
- Curly quotes and long dashes are converted to plain ones. A single curly quote makes a text count as UCS-2, which fits 70 characters per SMS instead of 160.

## AI morning texts

Add an `ai` block to a client:

```js
ai: { time: '06:45', notes: 'Push protein. Blunt.', fallback: 'Open your plan: {site}' },
```

At that time, it fetches their `site`, gives it to Claude with the date and the plan's week and day, and sends the text Claude writes (two SMS at most). If the site or Claude can't be reached, it sends `fallback` instead. Use **Preview** on the admin page to see today's text without sending it. Plan on a few cents per client per day.

## Costs

- **Twilio:** about 1 SMS segment per text. `npm run preview` counts segments for a week.
- **Netlify:** a run takes well under a second, so the 5-minute schedule should only use a few credits a month. On Netlify's credit-based plans, each production deploy costs 15 credits, which counts on the free plan's 300 a month. Batch your client edits into one deploy.

## Troubleshooting

| You see | Means |
|---|---|
| `undelivered 30034` | Number isn't attached to an approved A2P 10DLC campaign |
| `undelivered 30032` | Toll-free number isn't verified yet |
| `failed ... 21610` | That client replied STOP. They have to text START to get texts again |
| `undelivered 30007` | Carrier filtered the content. Make the text less promotional |
| Nothing sends | Check `DRY_RUN`/`PAUSED`, problems listed on the admin page, and Netlify → Logs → Functions → `tick` |

Every code links to Twilio's explanation from the admin page.
