# Bliss Tracking Checker — notes

A free tool at **www.blissdigital.id/en/tools/tracking-checker** (and `/id/…`),
part of the main website. It is listed in the navbar under **Tools**
(`nav.toolList` in `src/i18n/en.ts` and `id.ts`).

Enter one page address and it reports:

- **Tags:** Google Tag Manager, GA4, Google Ads (and whether a **conversion**
  is set up), Meta Pixel and TikTok Pixel, each with the IDs it found and
  where (in the page, or inside Tag Manager).
- **Exposed keys:** secret keys in public code (see "Exposed keys" below),
  shown masked and flagged first.
- **Problems:** no Google Ads conversion, the same ID loading twice (in the
  page *and* in Tag Manager, which double-counts), old Universal Analytics
  code, WhatsApp links that all open an empty chat, no way to get in touch.
- **Ways to get in touch:** tap-to-call links, WhatsApp links (with or without
  a pre-filled message), enquiry forms (search forms left out, embedded Google
  Forms, Typeform, Jotform, Tally and HubSpot noticed), email links.

---

## Where the parts live

    tracking-checker/lib/scan.js                    the engine (plain Node, no Next.js)
    tracking-checker/api/scan.mjs                   turns a web Request into the engine's call
    src/app/tools/tracking-checker/api/scan/route.ts
                                                    answers /tools/tracking-checker/api/scan
    src/app/(site)/[lang]/tools/tracking-checker/page.tsx
                                                    the page (server-rendered text, FAQ, structured data)
    src/components/tracking-checker.tsx             the form and report (client component)
    src/i18n/en.ts, id.ts (`tracking`)              every word of the page and report
    tracking-checker/test/run.js                    the tests

The page is a React page like the ROAS Calculator: its text is rendered on the
server, so search engines and AI tools read it without running JavaScript.
The report is drawn in the browser from the engine's answer, which is
language-neutral codes; the component turns them into English or Indonesian.

---

## How a check works

1. **The page.** Fetched once, following redirects, with a Chrome-like user
   agent that names the tool. The whole HTML is searched, including inline
   scripts and JSON (frameworks often pass tag settings there).
2. **Google's loaders.** Tag Manager containers (`gtm.js?id=GTM-…`) and
   `gtag.js` files the page names are public; up to 3 are read, so tags set
   up inside Tag Manager count.
3. **Site scripts.** Up to 8 script files: the site's own first, then other
   non-vendor domains (big sites serve their code from a CDN domain).

What counts as found:

| Tag | Found when |
|---|---|
| Google Tag Manager | a `GTM-…` ID |
| GA4 | a `G-…` ID near Google tag code (so product codes like "G-SHOCK1" in page text are ignored); any `G-…` inside a container |
| Google Ads | an `AW-…` ID. **Conversion:** a `send_to` with a label (`AW-…/label`), a `gtag('event','conversion',…)` call, or a Google Ads conversion tag (`__awct`) in a container |
| Meta Pixel | Meta's code (`fbevents.js`, `fbq('init',…)`) **and** a pixel ID (all digits) |
| TikTok Pixel | TikTok's code (`analytics.tiktok.com/i18n/pixel`, `ttq.load(…)`) **and** a pixel ID (starts with a letter, usually C) |

A pixel whose code is found **without** an ID is reported as **unclear**, not
found: it may be switched off, or get its ID later. Pixel IDs written as a
setting (`"pixelId":"…"`) join whichever platform's code was found.

"Loads twice" means the same ID appears in the page (or site scripts) **and**
inside a Tag Manager container. A pixel mentioned twice in one snippet (script
plus no-JavaScript image) is not flagged.

### Exposed keys

Anything in a page, a site script or a Tag Manager container is public, so a
server key found there can be copied by anyone. Two levels of patterns keep
false alarms down (`findSecrets()` in `lib/scan.js`):

- **Distinctive formats, searched everywhere:** Meta access tokens (`EAA…`),
  the GA4 Measurement Protocol `api_secret`, Stripe live keys (`sk_live_`,
  `rk_live_`), AWS access keys (`AKIA…`), private keys, Slack (`xox…`),
  GitHub (`ghp_…`), SendGrid (`SG.…`), OpenAI (`sk-…`) and Telegram bot tokens.
- **Generic names, searched only in Tag Manager containers:** `access_token`,
  `api_secret`, `client_secret`, `secret_key`, `private_key`, `auth_token`,
  `Authorization: Bearer …`, and TikTok's `Access-Token` header. Big libraries
  use these words as variable names, so site scripts are not searched for them.

A value must mix letters and digits and not look like a placeholder
(`YOUR_…`, `xxxx`, `{{…}}`, …). Keys that are public by design are not
listed: Google Maps and Firebase keys (`AIza…`), Mapbox `pk.` tokens, and of
course tag and pixel IDs.

The answer never contains a whole key: only `type`, a masked `preview`
(first 4 and last 3 characters), and where it was found. A test checks that
the full keys never appear in the response. On 9 real Indonesian sites
(Gojek, Ruangguru, Detik, Kompas, Sociolla, Zalora, Traveloka, Kopi
Kenangan, Bliss), with up to 3 containers and 8 scripts each, it raised no
false alarms.

### What it can't see (the report says so)

- Tags that load only after a visitor accepts cookies (a cookie banner is
  noticed and mentioned), or that an app adds after the page opens.
- Server-side tracking (Meta Conversions API, TikTok Events API, server-side
  Tag Manager).
- Whether events actually fire: it reads code, it doesn't click buttons.
- Pages drawn entirely by JavaScript whose tags load later: when nothing is
  found on a page with several scripts, the report suggests Google Tag
  Assistant and the pixel helpers instead of implying there is no tracking.

---

## Safety and limits

The network layer is shared with the AI Readiness Check (`exports.net` in
`ai-readiness/lib/scan.js`): only public addresses (DNS answers are checked,
private and local ranges refused), secure `https://` pages only, at most 40
requests and 25 seconds per check, capped downloads (page 3 MB, container
2.5 MB, script 1.5 MB). The route sets `maxDuration = 60` as a hard stop.
One check per visitor every 15 seconds on a warm function instance.

Nothing is stored: no reports, no addresses, no logs beyond Vercel's own
request log (an unexpected failure is logged with the checked address).

---

## Run the tests

    npm run test:tracking-checker

From the repository root, Node 22 or 24. A local server serves made-up pages
and a fake Tag Manager (`BLISS_GTM_BASE`); all 44 checks pass as shipped.
The tests set `BLISS_ALLOW_PRIVATE=1` to reach their local server. Never set
it, or `BLISS_GTM_BASE`, on Vercel.

## Add a platform later

Add its patterns to `findTags()` in `lib/scan.js`, a row to the summary in
`summarise()`, its text under `tracking.report.tags` in both language files,
a row in `TagRows` in `src/components/tracking-checker.tsx`, and a fixture
page plus checks in `test/run.js`.
