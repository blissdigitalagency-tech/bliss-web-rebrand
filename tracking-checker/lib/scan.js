// Bliss Tracking Checker: the engine behind /tools/tracking-checker.
//
// Given one page address, it reports which ad and analytics tags load
// (Google Tag Manager, GA4, Google Ads, Meta Pixel, TikTok Pixel), whether
// Google Ads has a conversion set up, tags that load twice, and the ways a
// visitor can get in touch (phone, WhatsApp, forms, email).
//
// It reads, in order: the page's HTML (inline scripts and JSON included), the
// public Google Tag Manager container(s) and gtag.js files the page loads, and
// up to MAX_SCRIPTS of the site's own script files. It does not run
// JavaScript, so it cannot see tags that only appear after a cookie banner or
// that an app adds later; the report says so.
//
// Plain Node, no Next.js, so the tests call it directly. The network layer
// (private-address blocking, size and time limits) is shared with the AI
// Readiness Check: see ai-readiness/lib/scan.js. Answers are language-neutral
// codes; the page turns them into English or Indonesian text.
"use strict";

const { Parser: HtmlParser } = require("htmlparser2");
const { net } = require("../../ai-readiness/lib/scan.js");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 " +
  "BlissTrackingCheck/1.0 (+https://www.blissdigital.id/en/tools/tracking-checker)";
const MAX_CONTAINERS = 3; // GTM containers and gtag.js files read per check
const MAX_SCRIPTS = 8; // the site's own script files read per check
const CAP = { container: 2500000, script: 1500000 };
// The tests serve their own containers; the live tool reads Google's
const gtmBase = () => process.env.BLISS_GTM_BASE || "https://www.googletagmanager.com";

/* ------------------------------------------------------------- reading */

// Containers and bundles hide quotes and slashes behind escapes; undo the
// common ones so one set of patterns works on every source.
function unescape(s) {
  return s
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\(["'/])/g, "$1");
}

const VENDOR_HOST = /(^|\.)(googletagmanager\.com|google-analytics\.com|googleadservices\.com|google\.com|doubleclick\.net|facebook\.net|facebook\.com|tiktok\.com|tiktokcdn\.com|gstatic\.com|cloudflare\.com|jsdelivr\.net|unpkg\.com|jquery\.com)$/i;
// Second-level labels that belong to the country code, e.g. example.co.id
const SLD = new Set(["co", "com", "ac", "or", "net", "go", "sch", "web", "my", "biz", "org", "gov", "edu", "id"]);
function siteOf(host) {
  const p = host.toLowerCase().replace(/\.$/, "").split(".");
  const n = p.length >= 3 && p[p.length - 1].length === 2 && SLD.has(p[p.length - 2]) ? 3 : 2;
  return p.slice(-n).join(".");
}

/** Links, forms, scripts and frames, from one pass over the HTML. */
function readHtml(html, base) {
  const out = { scripts: [], inline: [], links: [], forms: [], frames: [], text: 0 };
  let inScript = false, inStyle = false, form = null, current = "";
  const abs = (v) => { try { return new URL(v, base).toString(); } catch { return null; } };
  const parser = new HtmlParser(
    {
      onopentag(name, a) {
        if (name === "script") {
          inScript = true; current = "";
          const type = (a.type || "").toLowerCase();
          if (a.src && (!type || /javascript|module/.test(type))) { const u = abs(a.src); if (u) out.scripts.push(u); }
        } else if (name === "style") inStyle = true;
        else if (name === "a" && a.href) out.links.push(a.href.trim());
        else if (name === "iframe" && a.src) { const u = abs(a.src); if (u) out.frames.push(u); }
        else if (name === "form") {
          const search = (a.role || "").toLowerCase() === "search" || /search|cari/i.test(a.action || "") || /search/i.test(a.class || "");
          form = { fields: 0, search };
          out.forms.push(form);
        } else if (form && (name === "input" || name === "textarea" || name === "select")) {
          const type = (a.type || "text").toLowerCase();
          if (!["hidden", "submit", "button", "reset", "image", "checkbox", "radio"].includes(type)) {
            form.fields += 1;
            if (form.fields === 1 && /^(q|s|search|query|keyword|cari)$/i.test(a.name || "")) form.search = true;
          }
        }
      },
      ontext(t) {
        if (inScript) current += t;
        else if (!inStyle) out.text += t.trim().length;
      },
      onclosetag(name) {
        if (name === "script") { inScript = false; if (current.trim()) out.inline.push(current); }
        else if (name === "style") inStyle = false;
        else if (name === "form") form = null;
      },
    },
    { decodeEntities: true },
  );
  parser.write(html);
  parser.end();
  return out;
}

/* ------------------------------------------------------------ the tags */

const uniq = (a) => [...new Set(a)];
const all = (re, s, group = 1) => { const r = []; for (const m of s.matchAll(re)) r.push(m[group]); return r; };

// A GA4 measurement ID only counts near Google tag code, so product codes
// such as "G-SHOCK1" in page text are ignored.
function ga4Ids(s, anywhere) {
  const ids = [];
  for (const m of s.matchAll(/\bG-(?=[A-Z0-9]*\d)[A-Z0-9]{6,12}\b/g)) {
    if (anywhere) { ids.push(m[0]); continue; }
    const near = s.slice(Math.max(0, m.index - 400), m.index + 400);
    if (/gtag|googletagmanager|google-analytics|measurement_?id|send_to|ga4/i.test(near)) ids.push(m[0]);
  }
  return ids;
}

/**
 * Everything one source tells us. `anywhere` is true for GTM containers and
 * gtag.js files, which hold nothing but tags, so every ID in them counts.
 */
function findTags(raw, anywhere) {
  const s = unescape(raw);
  const r = {
    gtm: uniq(all(/\b(GTM-[A-Z0-9]{4,9})\b/g, s)),
    ga4: uniq(ga4Ids(s, anywhere)),
    ua: /\bUA-\d{4,10}-\d{1,4}\b/.test(s) && /google-analytics|analytics\.js|gtag|_gaq|ga\(/i.test(s),
    ads: uniq(all(/\b(AW-\d{6,13})\b/g, s)),
    adsConversion:
      /\bAW-\d{6,13}\/[\w-]{6,}/.test(s) ||
      /['"]conversion['"]\s*,\s*\{[^}]*send_to/.test(s) ||
      (anywhere && /__awct|vtp_conversionId|vtp_conversionLabel/.test(s)),
    meta: false, metaIds: [], metaEvents: [],
    tiktok: false, tiktokIds: [], tiktokEvents: [],
    // IDs written as a setting (e.g. "pixelId":"1561…" in a site's own data).
    // They only count when Meta's or TikTok's code is found in some source.
    pixelSettings: uniq(all(/pixel_?ids?["']?\s*[:=]\s*["']([A-Z0-9]{14,25})["']/gi, s)),
  };

  // Meta Pixel: Meta's loader, the fbq() calls, or the no-JavaScript image
  r.meta = /connect\.facebook\.net\/[\w-]+\/fbevents\.js|fbq\(\s*['"]init['"]|facebook\.com\/tr\?id=\d/.test(s);
  if (r.meta) {
    r.metaIds = uniq([
      ...all(/fbq\(\s*['"]init['"]\s*,\s*['"]?(\d{14,17})/g, s),
      ...all(/facebook\.com\/tr\?id=(\d{14,17})/g, s),
    ]);
    r.metaEvents = uniq(all(/fbq\(\s*['"]track(?:Custom)?['"]\s*,\s*['"](\w+)['"]/g, s));
  }

  // TikTok Pixel: TikTok's loader or the ttq calls. TikTok IDs start with a
  // letter, so they never mix with Meta's all-digit IDs.
  r.tiktok = /analytics\.tiktok\.com\/i18n\/pixel|ttq\.(?:load|page|track|identify)\(/.test(s);
  if (r.tiktok) {
    r.tiktokIds = uniq([
      ...all(/ttq\.load\(\s*['"]([A-Z0-9]{15,25})['"]/g, s),
      // The same call shortened inside a GTM container: a.load("C10ST…")
      ...all(/\b[a-z_$]{1,3}\.load\(\s*['"](C[A-Z0-9]{15,24})['"]\s*[,)]/g, s),
      ...all(/sdkid=([A-Z0-9]{15,25})/g, s),
    ]);
    r.tiktokEvents = uniq(all(/ttq\.track\(\s*['"](\w+)['"]/g, s));
  }
  return r;
}

/* --------------------------------------------------- exposed secret keys */

// Keys that must stay on a server: anything in a page, a site script or a
// Tag Manager container is public, so finding one there means anyone can copy
// it. Keys that are public by design (Google Maps and Firebase "AIza…" keys,
// Mapbox "pk." tokens, pixel and tag IDs) are deliberately not listed.
//
// Distinctive formats are near-certain wherever they appear, so every source
// is searched for them.
const SECRET_FORMATS = [
  ["metaToken", /\b(EAA[A-Za-z0-9]{90,})\b/g],
  ["stripeKey", /\b((?:sk|rk)_live_[A-Za-z0-9]{20,})\b/g],
  ["awsKey", /\b(AKIA[0-9A-Z]{16})\b/g],
  ["privateKey", /(-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----)/g],
  ["slackToken", /\b(xox[baprs]-[A-Za-z0-9-]{10,})\b/g],
  ["githubToken", /\b(gh[pousr]_[A-Za-z0-9]{36,})\b/g],
  ["sendgridKey", /\b(SG\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,})\b/g],
  ["openaiKey", /\b(sk-(?:proj-)?[A-Za-z0-9_-]{32,})\b/g],
  ["telegramToken", /\b(\d{8,10}:AA[A-Za-z0-9_-]{33})\b/g],
  ["ga4Secret", /\bapi_secret["']?\s*[:=]\s*["']?([A-Za-z0-9_-]{16,40})/g],
];
// Generic names (access_token, client_secret, Bearer …) also appear as plain
// variable names in big libraries, so they are only searched for where
// people type values by hand: Tag Manager containers.
const SECRET_NAMES = [
  ["tiktokToken", /\bAccess-Token["']?\s*[:=]\s*["']([A-Za-z0-9]{30,})["']/gi],
  ["genericSecret", /\b(?:access_?token|api_?secret|client_?secret|secret_?key|private_?key|auth_?token)["']?\s*[:=]\s*["']([A-Za-z0-9._-]{20,})["']/gi],
  ["genericSecret", /\bAuthorization["']?\s*[:=]\s*["']Bearer\s+([A-Za-z0-9._-]{20,})["']/gi],
];
const PLACEHOLDER = /your|xxxx|example|sample|placeholder|dummy|test_?key|here|\{\{|\$\{|undefined|null|replace/i;
// A real key mixes letters and digits; "aaaaaaaaaaaaaaaaaaaa" or a word isn't one
const looksLikeKey = (v) => /[A-Za-z]/.test(v) && /\d/.test(v) && new Set(v).size > 6 && !PLACEHOLDER.test(v);

/** Secret keys in one source, as { type, value }. */
function findSecrets(raw, kind) {
  const s = unescape(raw);
  const out = [];
  const add = (type, value) => { if (type === "privateKey" || looksLikeKey(value)) out.push({ type, value }); };
  for (const [type, re] of SECRET_FORMATS) for (const m of s.matchAll(re)) add(type, m[1]);
  if (kind === "container") for (const [type, re] of SECRET_NAMES) for (const m of s.matchAll(re)) add(type, m[1]);
  return out;
}

// Never send a found key back whole: the report would publish it again
const mask = (type, v) => (type === "privateKey" ? "-----BEGIN … PRIVATE KEY-----" : v.length > 12 ? `${v.slice(0, 4)}••••••${v.slice(-3)}` : "••••••");

/* ------------------------------------------------- ways to get in touch */

const digits = (s) => String(s || "").replace(/[^\d]/g, "");
function readContact(page, inlineText) {
  const phones = [], wa = [], mail = [];
  for (const href of page.links) {
    const h = href.trim();
    if (/^tel:/i.test(h)) { const d = digits(h.slice(4)); if (d.length >= 6) phones.push(d); }
    else if (/^mailto:/i.test(h)) mail.push(h.slice(7).split("?")[0].toLowerCase());
    else if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b|^whatsapp:/i.test(h)) {
      let number = "", text = null;
      try {
        const u = new URL(h.startsWith("//") ? "https:" + h : h.replace(/^whatsapp:\/\//i, "https://api.whatsapp.com/"));
        number = digits(/wa\.me$/i.test(u.hostname) ? u.pathname : u.searchParams.get("phone"));
        text = u.searchParams.get("text");
      } catch { /* keep what we have */ }
      wa.push({ number, prefilled: !!(text && text.trim()) });
    } else if (/^(https?:)?\/\/(wa\.link|walink\.co|bit\.ly\/wa|s\.id\/wa)/i.test(h)) {
      wa.push({ number: "", prefilled: null }); // a short link: we can't see the message
    }
  }
  // A chat button added by a script (floating WhatsApp widgets)
  const waInScript = !wa.length && /wa\.me\/\d{6,}|api\.whatsapp\.com\/send/.test(inlineText);

  const forms = page.forms.filter((f) => f.fields > 0 && !f.search);
  const embedded = uniq(
    page.frames
      .map((src) => {
        if (/docs\.google\.com\/forms|forms\.gle/i.test(src)) return "Google Forms";
        if (/typeform\.com/i.test(src)) return "Typeform";
        if (/jotform/i.test(src)) return "Jotform";
        if (/tally\.so/i.test(src)) return "Tally";
        if (/hsforms|hubspot/i.test(src)) return "HubSpot";
        return null;
      })
      .filter(Boolean),
  );

  const waNumbers = uniq(wa.map((w) => w.number).filter(Boolean));
  const known = wa.filter((w) => w.prefilled !== null);
  return {
    phone: { count: phones.length, numbers: uniq(phones).slice(0, 3) },
    whatsapp: {
      count: wa.length,
      numbers: waNumbers.slice(0, 3),
      // yes: every link has a message; some: a mix (often a footer icon
      // without one); no: every link opens an empty chat
      prefilled: !known.length ? "unknown" : known.every((w) => w.prefilled) ? "yes" : known.some((w) => w.prefilled) ? "some" : "no",
      viaScript: waInScript,
    },
    forms: { count: forms.length, fields: forms.map((f) => f.fields).slice(0, 5), embedded },
    email: { count: mail.length },
  };
}

/* --------------------------------------------------------------- notes */

function readNotes(html, page) {
  const consent = /cookiebot|onetrust|cookieyes|complianz|iubenda|usercentrics|cookie-?consent|gtag\(\s*['"]consent['"]|cmp\.js|termly/i.test(html);
  let platform = null;
  if (/cdn\.shopify\.com|Shopify\.theme/i.test(html)) platform = "shopify";
  else if (/static\.wixstatic\.com|wix\.com/i.test(html)) platform = "wix";
  else if (/squarespace\.com|static1\.squarespace/i.test(html)) platform = "squarespace";
  else if (/webflow\.(com|io)/i.test(html)) platform = "webflow";
  else if (/\/wp-content\/|\/wp-includes\//i.test(html)) platform = "wordpress";
  // Little text but several scripts: the page is drawn in the browser
  const jsApp = page.text < 400 && page.scripts.length >= 3;
  return { consent, platform, jsApp };
}

/* ------------------------------------------------------------- network */

async function fetchText(scan, url, cap) {
  let current = url;
  for (let hop = 0; hop < 3; hop++) {
    const { res } = await net.requestOnce(scan, current, UA);
    if ([301, 302, 303, 307, 308].includes(res.status)) {
      res.body && res.body.cancel().catch(() => {});
      const loc = res.headers.get("location");
      if (!loc) return null;
      current = new URL(loc, current).toString();
      continue;
    }
    if (res.status !== 200) { res.body && res.body.cancel().catch(() => {}); return null; }
    const { buf } = await net.readCapped(res, cap);
    return net.decodeBody(buf, res.headers.get("content-type") || "");
  }
  return null;
}

// One extra file; a failure on it never fails the whole check
const tryFetch = (scan, url, cap) => fetchText(scan, url, cap).catch(() => null);

/* ---------------------------------------------------------------- check */

/**
 * Check one page. `target` is a URL that has passed the address checks.
 * Throws network errors for the handler to turn into a message.
 */
async function check(scan, target) {
  const page = await net.fetchPage(scan, target.toString(), UA);
  if (page.problem) return { error: "redirects" };
  if (net.refusal(page.status, page.html, page.mitigated)) return { error: "blocked" };
  if (page.status !== 200) return { error: "status", status: page.status };
  if (!/html/i.test(page.contentType || "") && !/<html|<body|<head/i.test(page.html.slice(0, 3000))) return { error: "notHtml" };

  const base = page.finalUrl;
  const doc = readHtml(page.html, base);
  const sources = []; // { kind: "page" | "container" | "script", ref, tags }
  sources.push({ kind: "page", ref: base, tags: findTags(page.html, false), secrets: findSecrets(page.html, "page") });

  // Google's loaders: GTM containers and gtag.js files the page names
  const fromPage = sources[0].tags;
  const loaderIds = uniq([
    ...fromPage.gtm,
    ...doc.scripts.flatMap((u) => { const m = /googletagmanager\.com\/(?:gtag\/js|gtm\.js)\?id=([\w-]+)/.exec(u); return m ? [m[1]] : []; }),
  ]).slice(0, MAX_CONTAINERS);
  const containers = await Promise.all(
    loaderIds.map(async (id) => {
      const path = id.startsWith("GTM-") ? `/gtm.js?id=${encodeURIComponent(id)}` : `/gtag/js?id=${encodeURIComponent(id)}`;
      const text = await tryFetch(scan, gtmBase() + path, CAP.container);
      return { id, read: !!(text && text.length > 200), text };
    }),
  );
  for (const c of containers) if (c.read) sources.push({ kind: "container", ref: c.id, tags: findTags(c.text, true), secrets: findSecrets(c.text, "container") });

  // The site's own scripts first, in page order, then scripts on other
  // domains that aren't ad vendors or public libraries (big sites serve their
  // code from a CDN domain such as assets.example.io)
  const site = siteOf(new URL(base).hostname);
  const hostOf = (u) => { try { return new URL(u).hostname; } catch { return ""; } };
  const candidates = uniq(doc.scripts).filter((u) => /^https?:/.test(u) && hostOf(u) && !VENDOR_HOST.test(hostOf(u)));
  const own = [
    ...candidates.filter((u) => siteOf(hostOf(u)) === site),
    ...candidates.filter((u) => siteOf(hostOf(u)) !== site),
  ].slice(0, MAX_SCRIPTS);
  const scripts = await Promise.all(own.map((u) => tryFetch(scan, u, CAP.script)));
  scripts.forEach((text, i) => { if (text) sources.push({ kind: "script", ref: own[i], tags: findTags(text, false), secrets: findSecrets(text, "script") }); });

  return { ...summarise(sources, containers, doc, page), scriptsRead: scripts.filter(Boolean).length };
}

/** Turn what every source found into the report's answer. */
function summarise(sources, containers, doc, page) {
  const inPage = (s) => s.kind !== "container"; // the page and the site's own scripts
  const collect = (key) => {
    const ids = new Map(); // id -> Set of where it was found
    for (const s of sources) for (const id of s.tags[key]) {
      if (!ids.has(id)) ids.set(id, new Set());
      ids.get(id).add(inPage(s) ? "page" : "gtm");
    }
    return ids;
  };
  const tag = (found, idsMap, extra = {}) => {
    const ids = [...idsMap.keys()];
    const twice = ids.filter((id) => idsMap.get(id).size > 1);
    const via = uniq([...idsMap.values()].flatMap((v) => [...v]));
    return { state: found || ids.length ? "found" : "missing", ids: ids.slice(0, 4), via, twice, ...extra };
  };
  const any = (fn) => sources.some((s) => fn(s.tags));

  const gtmIds = collect("gtm");
  const gtm = {
    state: gtmIds.size ? "found" : "missing",
    ids: [...gtmIds.keys()].slice(0, 4),
    containers: containers.filter((c) => c.id.startsWith("GTM-")).map((c) => ({ id: c.id, read: c.read })),
    twice: [],
    via: [],
  };
  // Google Ads IDs in a gtag.js file named after a GA4 ID are the site's own
  // linked accounts, so they count as found through Google's loader.
  const ga4 = tag(false, collect("ga4"), { legacyUA: any((t) => t.ua) });
  const ads = tag(false, collect("ads"), { conversion: any((t) => t.adsConversion) });
  // Pixel IDs written as settings join the platform whose code we found:
  // Meta IDs are all digits, TikTok IDs start with a letter
  const metaCode = any((t) => t.meta), tiktokCode = any((t) => t.tiktok);
  for (const s of sources) for (const id of s.tags.pixelSettings) {
    if (metaCode && /^\d{14,17}$/.test(id)) s.tags.metaIds.push(id);
    else if (tiktokCode && /^C[A-Z0-9]{15,24}$/.test(id)) s.tags.tiktokIds.push(id);
  }
  // A pixel counts as found only with its ID. Code without an ID may be
  // switched off, or get its ID later: "unclear", for a check by hand.
  const pixel = (code, ids, events) => {
    const t = tag(false, ids, { events });
    if (t.state === "missing" && code) t.state = "unclear";
    return t;
  };
  const meta = pixel(metaCode, collect("metaIds"), uniq(sources.flatMap((s) => s.tags.metaEvents)).slice(0, 8));
  const tiktok = pixel(tiktokCode, collect("tiktokIds"), uniq(sources.flatMap((s) => s.tags.tiktokEvents)).slice(0, 8));
  const tags = { gtm, ga4, ads, meta, tiktok };

  // Exposed keys: one entry per key, masked, with where it was found
  const seen = new Set();
  const secrets = [];
  for (const src of sources) for (const { type, value } of src.secrets || []) {
    if (seen.has(value) || secrets.length >= 5) continue;
    seen.add(value);
    const where = src.kind === "container" ? "gtm" : src.kind;
    let file = src.kind === "container" ? src.ref : "";
    if (src.kind === "script") { try { file = new URL(src.ref).pathname.split("/").pop() || src.ref; } catch { file = ""; } }
    secrets.push({ type, preview: mask(type, value), where, file });
  }

  const inline = doc.inline.join("\n");
  const contact = readContact(doc, inline);
  const notes = { ...readNotes(page.html, doc), truncated: !!page.truncated };

  // The report's headline numbers
  const problems = [];
  if (secrets.length) problems.push("secretExposed");
  if (ads.state === "found" && !ads.conversion) problems.push("adsNoConversion");
  for (const k of ["ga4", "ads", "meta", "tiktok"]) if (tags[k].twice.length) problems.push(k + "Twice");
  if (ga4.legacyUA) problems.push("legacyUA");
  if (contact.whatsapp.prefilled === "no") problems.push("waEmpty");
  if (!contact.phone.count && !contact.whatsapp.count && !contact.whatsapp.viaScript && !contact.forms.count && !contact.forms.embedded.length) problems.push("noContact");
  const found = ["gtm", "ga4", "ads", "meta", "tiktok"].filter((k) => tags[k].state === "found").length;
  if (!found) problems.push("noTags");
  const toCheck = ["testEnquiry"];
  for (const k of ["ga4", "ads", "meta", "tiktok"]) if (tags[k].ids.length > 1) toCheck.push(k + "Several");
  for (const k of ["meta", "tiktok"]) if (tags[k].state === "unclear") toCheck.push(k + "Unclear");
  // Nothing found on a page with several scripts: tags may load later
  if (!found && doc.scripts.length >= 3) toCheck.push("lateLoad");

  return {
    url: page.finalUrl,
    hops: page.hops,
    tags,
    secrets,
    contact,
    notes,
    containersRead: containers.filter((c) => c.read).length,
    summary: { found, total: 5, problems, toCheck },
  };
}

/* ------------------------------------------------------------- handler */

// Best-effort spacing per visitor, as in the AI Readiness Check: function
// instances aren't shared, so this only catches repeats on a warm instance.
const recent = new Map();
function throttled(ip) {
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 60000) recent.delete(k);
  if (recent.has(ip) && now - recent.get(ip) < 15000) return true;
  recent.set(ip, now);
  return false;
}

const errText = (e) => [e && e.code, e && e.name, e && e.cause && e.cause.code, e && e.cause && e.cause.name].filter((x) => typeof x === "string").join(" ");
const NETWORK_ERRORS = [
  [/EPRIVATE|EBADURL/, 400, "private"],
  [/ENOTFOUND|ENODATA/, 400, "notFound"],
  [/EDEADLINE|Abort|Timeout|UND_ERR_(HEADERS|BODY|CONNECT)_TIMEOUT|ETIMEDOUT|EAI_AGAIN/, 504, "timeout"],
  [/CERT|SELF_SIGNED|UNABLE_TO_VERIFY|ALTNAME|DEPTH_ZERO|ERR_TLS|SSL/, 502, "certificate"],
  [/ECONNREFUSED/, 502, "refused"],
];

exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });

  let url = "";
  if (String(event.httpMethod || "GET").toUpperCase() === "POST") {
    let b = null;
    try { b = JSON.parse(event.body || ""); } catch { /* answered below */ }
    url = b && typeof b.url === "string" ? b.url : "";
  } else url = (event.queryStringParameters || {}).url || "";

  const target = net.normaliseUrl(url);
  if (!target) return reply(400, { error: "invalid" });
  const why = target.protocol !== "https:" && !net.allowPrivate() ? "scheme" : net.urlProblem(target);
  if (why) return reply(400, { error: why === "scheme" || why === "credentials" || why === "port" ? why : "private" });

  const hd = event.headers || {};
  const ip = hd["x-real-ip"] || String(hd["x-vercel-forwarded-for"] || hd["x-forwarded-for"] || "").split(",")[0].trim() || hd["client-ip"] || "unknown";
  if (throttled(ip)) return reply(429, { error: "throttled" });

  const scan = net.newScan();
  try {
    const out = await check(scan, target);
    if (out.error) return reply(out.error === "status" ? 502 : 422, out);
    return reply(200, { ...out, checkedAt: new Date().toISOString() });
  } catch (err) {
    const code = errText(err);
    const hit = NETWORK_ERRORS.find(([re]) => re.test(code));
    if (!hit) console.error("tracking check failed", target.toString(), err);
    return reply(hit ? hit[1] : 502, { error: hit ? hit[2] : "connect" });
  } finally {
    scan.done();
  }
};

// For the tests
exports._findTags = findTags;
exports._readContact = (html) => { const d = readHtml(html, "https://example.com/"); return readContact(d, d.inline.join("\n")); };
exports._siteOf = siteOf;
exports._findSecrets = findSecrets;
