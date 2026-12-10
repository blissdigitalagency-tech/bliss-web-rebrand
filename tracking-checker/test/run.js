// Tracking Checker tests: a local server serves made-up pages and a fake
// Google Tag Manager, and each check is compared with the known answer.
// Run: npm run test:tracking-checker
"use strict";

const http = require("http");

// The tests use local servers, which the live tool refuses on purpose
process.env.BLISS_ALLOW_PRIVATE = "1";
const PORT = 8898;
process.env.BLISS_GTM_BASE = `http://127.0.0.1:${PORT}/gtm`;

const engine = require("../lib/scan.js");
const html = (head, body = "") => `<!doctype html><html><head><title>Test</title>${head}</head><body><h1>Clinic</h1><p>Book a visit today.</p>${body}</body></html>`;

const GTAG = (ids, extra = "") => `
<script async src="https://www.googletagmanager.com/gtag/js?id=${ids[0]}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());
${ids.map((id) => `gtag('config','${id}');`).join("")}${extra}</script>`;
const META = (id, events = "") => `<script>!function(f,b,e,v,n,t,s){n=f.fbq=function(){};t=b.createElement(e);t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '${id}');fbq('track', 'PageView');${events}</script>`;
const TIKTOK = (id) => `<script>!function (w, d, t) {w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js"};ttq.load('${id}');ttq.page();ttq.track('ClickButton');}(window, document, 'ttq');</script>`;
const GTM_SNIPPET = (id) => `<script>(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`;

// A container in the shape Google serves: JSON settings with escaped custom HTML
const CONTAINER = (parts) => `var data = {"resource":{"version":"7","tags":[${parts.join(",")}]}};` + "x".repeat(300);
const C_GA4 = (id) => `{"function":"__googtag","vtp_tagId":"${id}"}`;
const C_ADS_CONV = (id) => `{"function":"__awct","vtp_conversionId":"${id.slice(3)}","vtp_conversionLabel":"AbCdEfGh12","vtp_tagId":"${id}"}`;
const C_META = (id) => `{"function":"__html","vtp_html":"\\u003cscript\\u003e!function(f,b,e,v){}(window,document,\\"script\\",\\"https:\\/\\/connect.facebook.net\\/en_US\\/fbevents.js\\");fbq(\\"init\\",\\"${id}\\");fbq(\\"track\\",\\"Lead\\");\\u003c\\/script\\u003e"}`;
const C_TIKTOK = (id) => `{"function":"__html","vtp_html":"\\u003cscript\\u003e!function(w,d,t){var a=w[t]=w[t]||[];a.load=function(b,c){var f=\\"https:\\/\\/analytics.tiktok.com\\/i18n\\/pixel\\/events.js\\"};a.load(\\"${id}\\");a.page()}(window,document,\\"ttq\\");\\u003c\\/script\\u003e"}`;

const PAGES = {
  // Every tag written straight into the page, with a conversion and good contact links
  "/full.html": html(
    GTAG(["G-ABC123XYZ9", "AW-123456789"], "gtag('event','conversion',{'send_to':'AW-123456789/AbCdEf12'});") + META("123456789012345", "fbq('track','Lead');") + TIKTOK("CABCDEFGHIJ1234567890"),
    `<a href="tel:+62215550192">Call</a><a href="https://wa.me/6281234567890?text=Halo%20saya%20mau%20booking">WhatsApp</a>
     <form action="/booking"><input name="name"><input type="tel" name="phone"><textarea name="notes"></textarea><input type="hidden" name="x"><button>Send</button></form>
     <form role="search" action="/search"><input name="q"></form>`,
  ),
  // Tags set up only inside Tag Manager
  "/gtm.html": html(GTM_SNIPPET("GTM-TEST01"), `<a href="https://api.whatsapp.com/send?phone=6281234567890">Chat</a>`),
  // The same Meta pixel and GA4 ID in the page and inside Tag Manager
  "/twice.html": html(GTM_SNIPPET("GTM-TWICE1") + META("333333333333333") + GTAG(["G-TWICE12345"])),
  // Google Ads tag without a conversion
  "/noconv.html": html(GTAG(["G-NOCONV1234", "AW-555555555"]), `<a href="tel:0215550192">Call</a>`),
  // No tags; a product code that looks like a GA4 ID; WhatsApp without a message
  "/bare.html": html("", `<p>New G-SHOCK12 watch in stock.</p><a href="https://wa.me/6281234567890">WA</a><a href="https://wa.me/6281234567890">WA again</a>`),
  // Meta's loader with no pixel ID anywhere
  "/codeonly.html": html(`<script>!function(f,b,e,v){}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');</script>`),
  // The pixel ID as a setting in the page's data; Meta's loader in the site's own script
  "/setting.html": html(`<script src="/app.js"></script><script id="__DATA__" type="application/json">{"consent":{"pixelId":"444444444444444","gtmId":null}}</script>`),
  "/app.js": `function loadPixel(id){!function(f,b,e,v){}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',id);}`,
  // An old Universal Analytics snippet next to GA4
  "/legacy.html": html(GTAG(["G-LEGACY1234"]) + `<script>ga('create', 'UA-1234567-1', 'auto');</script>`),
  // Two WhatsApp links: one with a message (floating button), one without (footer)
  "/mixed.html": html("", `<a href="https://wa.me/6281234567890?text=Halo">Chat</a><a href="https://wa.me/6281234567890">WhatsApp</a><iframe src="https://docs.google.com/forms/d/e/abc/viewform"></iframe>`),
  // A page drawn by JavaScript
  "/app.html": `<!doctype html><html><head><script src="/a.js"></script><script src="/b.js"></script><script src="/c.js"></script></head><body><div id="root"></div></body></html>`,
  "/a.js": "console.log(1)", "/b.js": "console.log(2)", "/c.js": "console.log(3)",
  // A cookie banner
  "/consent.html": html(`<script src="https://consent.cookiebot.com/uc.js"></script>`),
  // Secret keys inside Tag Manager (a Conversions API token, a Bearer header)
  // and a GA4 Measurement Protocol secret in the page
  "/secrets.html": html(GTM_SNIPPET("GTM-SECRET") + `<script>fetch('https://www.google-analytics.com/mp/collect?measurement_id=G-SECRET1234&api_secret=Zx8qT2pLm4Nv7Rw1Ab3C')</script>`),
  // Things that look like keys but aren't secret, or aren't real
  "/notsecret.html": html(
    `<script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyA1b2C3d4E5f6G7h8I9j0KlMnOpQrStUvW"></script>
     <script>var config = { access_token: "YOUR_ACCESS_TOKEN_HERE", mapbox: "pk.eyJ1IjoiYmxpc3MiLCJhIjoiY2tzMTIzNDU2Nzg5MCJ9.abcDEF123" };</script>
     <script src="/lib.js"></script>`,
  ),
  // A library whose code names client_secret as a variable: not a key
  "/lib.js": `function auth(o){var client_secret="clientSecretParamName1234567";return {access_token:o.access_token, client_secret:client_secret}}`,
};
const CONTAINERS = {
  "GTM-TEST01": CONTAINER([C_GA4("G-GTM1234567"), C_ADS_CONV("AW-999999999"), C_META("222222222222222"), C_TIKTOK("CZZZZZZZZZZZZZZZZZZZ")]),
  "GTM-TWICE1": CONTAINER([C_GA4("G-TWICE12345"), C_META("333333333333333")]),
  "GTM-SECRET": CONTAINER([
    C_META("555555555555555"),
    `{"function":"__cvt_capi","vtp_accessToken":"${"EAAGm0PX4ZCpsBA" + "Kd8sQ2vN7".repeat(12) + "ZD3fQ"}"}`,
    `{"function":"__html","vtp_html":"\\u003cscript\\u003efetch(\\"https:\\/\\/business-api.tiktok.com\\/open_api\\/v1.3\\/event\\/track\\/\\",{headers:{\\"Access-Token\\":\\"a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0\\"}})\\u003c\\/script\\u003e"}`,
  ]),
};

const server = http.createServer((req, res) => {
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (u.pathname === "/gtm/gtm.js") {
    const body = CONTAINERS[u.searchParams.get("id")];
    res.writeHead(body ? 200 : 404, { "Content-Type": "application/javascript" });
    return res.end(body || "");
  }
  if (u.pathname.startsWith("/gtm/gtag/js")) { res.writeHead(404); return res.end(); }
  if (u.pathname === "/redirect") { res.writeHead(301, { Location: "/full.html" }); return res.end(); }
  if (u.pathname === "/missing") { res.writeHead(404, { "Content-Type": "text/html" }); return res.end("<html>no</html>"); }
  const body = PAGES[u.pathname];
  res.writeHead(body ? 200 : 404, { "Content-Type": u.pathname.endsWith(".js") ? "application/javascript" : "text/html; charset=utf-8" });
  res.end(body || "");
});

let ip = 0, passes = 0, fails = 0;
const check = async (path) => {
  const r = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: `http://127.0.0.1:${PORT}${path}` }), headers: { "client-ip": "ip" + ip++ } });
  return { status: r.statusCode, ...JSON.parse(r.body) };
};
const t = (name, got, expected) => {
  const g = JSON.stringify(got), e = JSON.stringify(expected);
  const ok = g === e;
  ok ? passes++ : fails++;
  console.log((ok ? "PASS" : "FAIL") + "  " + name.padEnd(52) + (ok ? "" : ` got ${g}  expected ${e}`));
};

(async () => {
  await new Promise((r) => server.listen(PORT, "127.0.0.1", r));

  const full = await check("/full.html");
  t("tags in the page: 4 found (no Tag Manager here)", full.summary.found, 4);
  t("  GA4 ID", full.tags.ga4.ids, ["G-ABC123XYZ9"]);
  t("  Google Ads with a conversion", [full.tags.ads.ids[0], full.tags.ads.conversion], ["AW-123456789", true]);
  t("  Meta pixel ID and events", [full.tags.meta.ids, full.tags.meta.events], [["123456789012345"], ["PageView", "Lead"]]);
  t("  TikTok pixel ID", full.tags.tiktok.ids, ["CABCDEFGHIJ1234567890"]);
  t("  phone link", full.contact.phone.count, 1);
  t("  WhatsApp with a message", full.contact.whatsapp.prefilled, "yes");
  t("  one enquiry form (search form left out)", [full.contact.forms.count, full.contact.forms.fields], [1, [3]]);
  t("  no problems", full.summary.problems, []);

  const gtm = await check("/gtm.html");
  t("tags inside Tag Manager: 5 found", gtm.summary.found, 5);
  t("  container read", [gtm.containersRead, gtm.tags.gtm.containers], [1, [{ id: "GTM-TEST01", read: true }]]);
  t("  GA4 found inside GTM", [gtm.tags.ga4.ids, gtm.tags.ga4.via], [["G-GTM1234567"], ["gtm"]]);
  t("  conversion found inside GTM", gtm.tags.ads.conversion, true);
  t("  Meta pixel from escaped custom HTML", gtm.tags.meta.ids, ["222222222222222"]);
  t("  TikTok pixel from shortened load()", gtm.tags.tiktok.ids, ["CZZZZZZZZZZZZZZZZZZZ"]);
  t("  WhatsApp with no message", gtm.contact.whatsapp.prefilled, "no");
  t("  empty WhatsApp is a problem", gtm.summary.problems, ["waEmpty"]);

  const twice = await check("/twice.html");
  t("same Meta pixel in page and GTM loads twice", twice.tags.meta.twice, ["333333333333333"]);
  t("same GA4 ID in page and GTM loads twice", twice.tags.ga4.twice, ["G-TWICE12345"]);
  t("  both flagged", twice.summary.problems.filter((p) => p.endsWith("Twice")).sort(), ["ga4Twice", "metaTwice"]);

  const noconv = await check("/noconv.html");
  t("Google Ads without a conversion", [noconv.tags.ads.conversion, noconv.summary.problems.includes("adsNoConversion")], [false, true]);

  const bare = await check("/bare.html");
  t("no tags: product code isn't read as GA4", [bare.summary.found, bare.tags.ga4.state], [0, "missing"]);
  t("  no tags and empty WhatsApp flagged", bare.summary.problems.sort(), ["noTags", "waEmpty"]);

  const codeonly = await check("/codeonly.html");
  t("Meta code without an ID is unclear", [codeonly.tags.meta.state, codeonly.summary.toCheck.includes("metaUnclear")], ["unclear", true]);

  const setting = await check("/setting.html");
  t("pixel ID in page data + loader in site script", [setting.tags.meta.state, setting.tags.meta.ids, setting.scriptsRead], ["found", ["444444444444444"], 1]);

  const legacy = await check("/legacy.html");
  t("old Universal Analytics flagged", [legacy.tags.ga4.legacyUA, legacy.summary.problems.includes("legacyUA")], [true, true]);

  const mixed = await check("/mixed.html");
  t("WhatsApp links with and without a message", [mixed.contact.whatsapp.prefilled, mixed.summary.problems.includes("waEmpty")], ["some", false]);
  t("  embedded Google Form found", mixed.contact.forms.embedded, ["Google Forms"]);

  const app = await check("/app.html");
  t("JavaScript page with no tags: tags may load later", app.summary.toCheck.includes("lateLoad"), true);

  const consent = await check("/consent.html");
  t("cookie banner noticed", consent.notes.consent, true);

  const secrets = await check("/secrets.html");
  const META_TOKEN = "EAAGm0PX4ZCpsBA" + "Kd8sQ2vN7".repeat(12) + "ZD3fQ";
  t("exposed keys found", secrets.secrets.map((k) => k.type).sort(), ["ga4Secret", "metaToken", "tiktokToken"]);
  t("  Meta token located in the GTM container", secrets.secrets.filter((k) => k.type === "metaToken").map((k) => [k.where, k.file]), [["gtm", "GTM-SECRET"]]);
  t("  shown masked", secrets.secrets.find((k) => k.type === "metaToken").preview, "EAAG••••••3fQ");
  t("  full keys never in the response", ["Zx8qT2pLm4Nv7Rw1Ab3C", META_TOKEN, "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0"].some((v) => JSON.stringify(secrets).includes(v)), false);
  t("  flagged as a problem first", secrets.summary.problems[0], "secretExposed");

  const notsecret = await check("/notsecret.html");
  t("Maps key, Mapbox token, placeholder, library names: no alarm", notsecret.secrets, []);

  const redirect = await check("/redirect");
  t("redirect followed", [redirect.url.endsWith("/full.html"), redirect.hops], [true, 1]);

  const missing = await check("/missing");
  t("404 page reported", [missing.error, missing.status], ["status", 404]);

  const bad = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: "" }), headers: { "client-ip": "z1" } });
  t("empty address refused", JSON.parse(bad.body).error, "invalid");
  const again1 = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: `http://127.0.0.1:${PORT}/bare.html` }), headers: { "client-ip": "same" } });
  const again2 = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: `http://127.0.0.1:${PORT}/bare.html` }), headers: { "client-ip": "same" } });
  t("second check within 15 seconds is throttled", [again1.statusCode, again2.statusCode], [200, 429]);

  t("site of example.co.id", engine._siteOf("www.example.co.id"), "example.co.id");
  t("site of cdn.example.com", engine._siteOf("cdn.example.com"), "example.com");

  // The live tool must refuse private addresses
  delete process.env.BLISS_ALLOW_PRIVATE;
  const priv = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: "https://192.168.1.10/" }), headers: { "client-ip": "p1" } });
  t("private address refused", JSON.parse(priv.body).error, "private");
  const http1 = await engine.handler({ httpMethod: "POST", body: JSON.stringify({ url: "http://example.com/" }), headers: { "client-ip": "p2" } });
  t("http:// refused", JSON.parse(http1.body).error, "scheme");

  server.close();
  console.log(`\n${passes} passed, ${fails} failed`);
  process.exit(fails ? 1 : 0);
})();
