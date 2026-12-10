"use client";

// The free Tracking Checker (/tools/tracking-checker): one page address in,
// a report on its tracking tags and contact links out. The check runs on the
// server (tracking-checker/lib/scan.js, answered at
// /tools/tracking-checker/api/scan) and answers in codes; this component turns
// them into the visitor's language with the text in src/i18n.

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { rich } from "@/components/Rich";
import { ArrowUpRight } from "@/components/icons";
import { WHATSAPP } from "@/lib/contact";

type T = Dictionary["tracking"];
type R = T["report"];

type Tag = { state: "found" | "missing" | "unclear"; ids: string[]; via: ("page" | "gtm")[]; twice: string[]; events?: string[]; conversion?: boolean; legacyUA?: boolean; containers?: { id: string; read: boolean }[] };
type Report = {
  url: string;
  checkedAt: string;
  containersRead: number;
  scriptsRead: number;
  tags: Record<"gtm" | "ga4" | "ads" | "meta" | "tiktok", Tag>;
  secrets: { type: keyof R["secrets"]["types"]; preview: string; where: "page" | "gtm" | "script"; file: string }[];
  contact: {
    phone: { count: number; numbers: string[] };
    whatsapp: { count: number; numbers: string[]; prefilled: "yes" | "some" | "no" | "unknown"; viaScript: boolean };
    forms: { count: number; fields: number[]; embedded: string[] };
    email: { count: number };
  };
  notes: { consent: boolean; platform: string | null; jsApp: boolean };
  summary: { found: number; total: number; problems: string[]; toCheck: string[] };
};

// Slots without a value are kept, so {ids} survives for withIds() below
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
const PLATFORMS: Record<string, string> = { shopify: "Shopify", wix: "Wix", squarespace: "Squarespace", webflow: "Webflow", wordpress: "WordPress" };

// Phone numbers as people write them: +62 813 7903 995 or 021 5095 9900
function prettyPhone(d: string) {
  if (d.startsWith("62")) return "+62 " + d.slice(2).replace(/(\d{3})(\d{4})(\d+)/, "$1 $2 $3");
  return d.replace(/(\d{3,4})(\d{4})(\d+)/, "$1 $2 $3");
}

type Tone = "ok" | "warn" | "bad" | "info";
function Row({ icon, name, status, tone, children }: { icon: ReactNode; name: string; status: string; tone: Tone; children: ReactNode }) {
  return (
    <li className="tc-row">
      <span className="tc-row__icon" aria-hidden="true">{icon}</span>
      <div className="tc-row__body">
        <p className="tc-row__name">{name}</p>
        {children}
      </div>
      <span className={`tc-status tc-status--${tone}`}>{status}</span>
    </li>
  );
}
const Detail = ({ children }: { children: ReactNode }) => <p className="tc-row__detail">{children}</p>;
const Fix = ({ label, children }: { label: string; children: ReactNode }) => (
  <p className="tc-fix">
    <b>{label}</b> {children}
  </p>
);
const Ids = ({ ids }: { ids: string[] }) => (
  <>
    {ids.map((id, i) => (
      <span key={id}>
        {i > 0 && ", "}
        <code>{id}</code>
      </span>
    ))}
  </>
);

/** Turns {ids} in a sentence into code-styled IDs, keeping the rest as text. */
function withIds(text: string, ids: string[], rest: Record<string, string> = {}) {
  const [before, after = ""] = fill(text, rest).split("{ids}");
  return (
    <>
      {before}
      <Ids ids={ids} />
      {after}
    </>
  );
}

const LOGOS: Record<string, ReactNode> = {
  gtm: <span className="tc-logo tc-logo--gtm">◆</span>,
  ga4: <span className="tc-logo tc-logo--ga4">G</span>,
  ads: <span className="tc-logo tc-logo--ads">A</span>,
  meta: <span className="tc-logo tc-logo--meta">∞</span>,
  tiktok: <span className="tc-logo tc-logo--tiktok">♪</span>,
};

function TagRows({ r, report }: { r: R; report: Report }) {
  const { tags } = report;
  const where = (t: Tag) => (t.via.length > 1 ? r.where.both : t.via[0] === "gtm" ? r.where.gtm : r.where.page);
  const extras = (key: "ga4" | "ads" | "meta" | "tiktok", t: Tag) => (
    <>
      {t.twice.length > 0 && <Fix label={r.checkLabel}>{withIds(r.tags.twiceFix, t.twice)}</Fix>}
      {t.ids.length > 1 && t.twice.length === 0 && <Fix label={r.checkLabel}>{fill(r.tags.severalFix, { n: t.ids.length })}</Fix>}
      {key === "ga4" && t.legacyUA && <Fix label={r.fixLabel}>{r.tags.ga4.legacyFix}</Fix>}
    </>
  );
  const pixelStatus = (t: Tag): [string, Tone] =>
    t.twice.length ? [r.status.twice, "warn"] : t.ids.length > 1 ? [fill(r.status.several, { n: t.ids.length }), "warn"] : [r.status.found, "ok"];

  const g = tags.gtm;
  const ga = tags.ga4;
  const ad = tags.ads;
  const rows: ReactNode[] = [
    <Row key="gtm" icon={LOGOS.gtm} name={r.tags.gtm.name} status={g.state === "found" ? r.status.found : r.status.missing} tone={g.state === "found" ? "ok" : "info"}>
      {g.state === "found" ? (
        <Detail>
          {withIds(r.tags.gtm.found, g.ids)} {g.containers?.some((c) => !c.read) ? r.tags.gtm.unread : r.tags.gtm.read}
        </Detail>
      ) : (
        <Detail>{r.tags.gtm.missing}</Detail>
      )}
    </Row>,
    <Row
      key="ga4"
      icon={LOGOS.ga4}
      name={r.tags.ga4.name}
      status={ga.state === "found" ? (ga.legacyUA ? r.status.legacy : pixelStatus(ga)[0]) : r.status.missing}
      tone={ga.state === "found" ? (ga.legacyUA ? "warn" : pixelStatus(ga)[1]) : "bad"}
    >
      {ga.state === "found" ? <Detail>{withIds(r.tags.ga4.found, ga.ids, { where: where(ga) })}</Detail> : <Detail>{r.tags.ga4.missing}</Detail>}
      {ga.state !== "found" && <Fix label={r.fixLabel}>{r.tags.ga4.missingFix}</Fix>}
      {ga.state === "found" && extras("ga4", ga)}
    </Row>,
    <Row
      key="ads"
      icon={LOGOS.ads}
      name={r.tags.ads.name}
      status={ad.state !== "found" ? r.status.missing : !ad.conversion ? r.status.noConversion : pixelStatus(ad)[0]}
      tone={ad.state !== "found" ? "info" : !ad.conversion ? "bad" : pixelStatus(ad)[1]}
    >
      {ad.state !== "found" ? (
        <Detail>{r.tags.ads.missing}</Detail>
      ) : (
        <Detail>{withIds(ad.conversion ? r.tags.ads.found : r.tags.ads.noConversion, ad.ids, { where: where(ad) })}</Detail>
      )}
      {ad.state === "found" && !ad.conversion && <Fix label={r.fixLabel}>{r.tags.ads.noConversionFix}</Fix>}
      {ad.state === "found" && extras("ads", ad)}
    </Row>,
  ];
  for (const key of ["meta", "tiktok"] as const) {
    const t = tags[key];
    const copy = r.tags[key];
    const [status, tone]: [string, Tone] = t.state === "found" ? pixelStatus(t) : t.state === "unclear" ? [r.status.unclear, "warn"] : [r.status.missing, "info"];
    rows.push(
      <Row key={key} icon={LOGOS[key]} name={copy.name} status={status} tone={tone}>
        {t.state === "found" ? (
          <Detail>
            {withIds(copy.found, t.ids, { where: where(t) })} {t.events?.length ? fill(copy.events, { events: t.events.join(", ") }) : null}
          </Detail>
        ) : (
          <Detail>{t.state === "unclear" ? copy.unclear : copy.missing}</Detail>
        )}
        {t.state === "unclear" && <Fix label={r.checkLabel}>{r.tags.unclearFix}</Fix>}
        {t.state === "found" && extras(key, t)}
      </Row>,
    );
  }
  return <ul className="tc-rows">{rows}</ul>;
}

/** Secret keys found in public code. Only a masked preview ever reaches the page. */
function SecretRows({ r, report }: { r: R; report: Report }) {
  const c = r.secrets;
  return (
    <div className="tc-secrets" role="alert">
      <p className="tc-secrets__intro">{c.intro}</p>
      <ul className="tc-rows">
        {report.secrets.map((k) => (
          <Row key={k.preview + k.where} icon="!" name={c.types[k.type] ?? c.types.genericSecret} status={r.status.secret} tone="bad">
            <Detail>
              <code>{k.preview}</code>
              {fill(c.detail, { preview: "", where: fill(c.where[k.where], { file: k.file }) })}
            </Detail>
          </Row>
        ))}
      </ul>
      {/* One fix for every key: the steps are the same */}
      <p className="tc-fix tc-secrets__fix">
        <b>{r.fixLabel}</b> {c.fix}
      </p>
      <p className="tc-secrets__note">{c.note}</p>
    </div>
  );
}

function ContactRows({ r, report }: { r: R; report: Report }) {
  const { phone, whatsapp: wa, forms } = report.contact;
  const c = r.contact;
  const numbers = (list: string[]) => list.map(prettyPhone).join(", ");
  const waText =
    wa.count === 0 ? (wa.viaScript ? c.whatsapp.script : c.whatsapp.missing) : fill(c.whatsapp[wa.prefilled], { n: wa.count, numbers: numbers(wa.numbers) || "WhatsApp" });
  const [waStatus, waTone]: [string, Tone] =
    wa.count === 0 && !wa.viaScript ? [r.status.missing, "info"] : wa.prefilled === "no" ? [r.status.empty, "bad"] : wa.prefilled === "some" ? [r.status.some, "warn"] : [r.status.found, "ok"];
  const formFound = forms.count > 0 || forms.embedded.length > 0;

  return (
    <>
      {report.summary.problems.includes("noContact") && <p className="tc-alert">{c.none}</p>}
      <ul className="tc-rows">
        <Row icon="✆" name={c.phone.name} status={phone.count ? r.status.found : r.status.missing} tone={phone.count ? "ok" : "info"}>
          <Detail>{phone.count ? fill(c.phone.found, { n: phone.count, numbers: numbers(phone.numbers) }) : c.phone.missing}</Detail>
        </Row>
        <Row icon="💬" name={c.whatsapp.name} status={waStatus} tone={waTone}>
          <Detail>{waText}</Detail>
          {(wa.prefilled === "no" || wa.prefilled === "some") && <Fix label={r.fixLabel}>{c.whatsapp.noFix}</Fix>}
        </Row>
        <Row icon="✎" name={c.forms.name} status={formFound ? r.status.found : r.status.missing} tone={formFound ? "ok" : "info"}>
          <Detail>
            {forms.count > 0 ? fill(c.forms.found, { n: forms.count }) : null}
            {forms.count > 0 && forms.embedded.length > 0 ? " " : null}
            {forms.embedded.length > 0 ? fill(c.forms.embedded, { names: forms.embedded.join(", ") }) : null}
            {!formFound ? c.forms.missing : null}
          </Detail>
        </Row>
        <Row icon="?" name={c.counted.name} status={r.status.check} tone="warn">
          <Detail>{c.counted.text}</Detail>
          <Fix label={r.checkLabel}>{c.counted.fix}</Fix>
        </Row>
      </ul>
    </>
  );
}

function ReportView({ lang, t, report, onAgain }: { lang: Locale; t: T; report: Report; onAgain: () => void }) {
  const r = t.report;
  const { summary, notes } = report;
  const problems = summary.problems.filter((p) => p !== "noTags").length;
  const verdict = summary.problems.includes("secretExposed")
    ? r.verdict.secret
    : summary.problems.includes("noTags")
    ? r.verdict.noTags
    : summary.problems.includes("adsNoConversion")
      ? r.verdict.noConversion
      : problems
        ? r.verdict.problems
        : r.verdict.clean;
  const when = new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(report.checkedAt));
  const message = fill(r.cta.whatsapp, { url: report.url, f: summary.found, p: problems });
  const tone = (n: number, bad: Tone) => (n ? bad : "ok");

  return (
    <section className="tc-report" aria-labelledby="tc-verdict" aria-live="polite">
      <div className="tc-report__top">
        <span className="tc-report__url">{report.url}</span>
        <span className="tc-report__meta">
          {fill(r.checked, { d: when })} · {fill(r.read, { c: report.containersRead, s: report.scriptsRead })}
        </span>
      </div>

      <div className="tc-summary">
        <div>
          <h2 className="tc-summary__title" id="tc-verdict">
            {rich(verdict.title)}
          </h2>
          <p className="tc-summary__text">{verdict.text}</p>
        </div>
        <dl className="tc-tiles">
          <div className={`tc-tile tc-tile--${summary.found ? "ok" : "bad"}`}>
            <dt>{r.tiles.found}</dt>
            <dd>
              {summary.found}/{summary.total}
            </dd>
          </div>
          <div className={`tc-tile tc-tile--${tone(problems, "bad")}`}>
            <dt>{r.tiles.problems}</dt>
            <dd>{problems}</dd>
          </div>
          <div className="tc-tile tc-tile--warn">
            <dt>{r.tiles.checks}</dt>
            <dd>{summary.toCheck.length}</dd>
          </div>
        </dl>
      </div>

      {report.secrets?.length > 0 && (
        <>
          <h3 className="tc-section tc-section--bad">{r.secrets.title}</h3>
          <SecretRows r={r} report={report} />
        </>
      )}

      <h3 className="tc-section">{r.sections.tags}</h3>
      <TagRows r={r} report={report} />

      <h3 className="tc-section">{r.sections.contact}</h3>
      <ContactRows r={r} report={report} />

      <div className="tc-limits">
        <h3 className="tc-limits__title">{r.limits.title}</h3>
        <ul>
          {summary.toCheck.includes("lateLoad") && <li className="tc-limits__strong">{r.limits.lateLoad}</li>}
          <li>{notes.consent ? r.limits.consent : r.limits.consentGeneric}</li>
          <li>{notes.platform && PLATFORMS[notes.platform] ? fill(r.limits.platform, { platform: PLATFORMS[notes.platform] }) : r.limits.apps}</li>
          <li>{r.limits.server}</li>
          <li>{r.limits.fire}</li>
        </ul>
      </div>

      <div className="tc-cta">
        <p>{r.cta.text}</p>
        <div className="tc-cta__actions">
          <a className="btn tc-cta__btn" href={`${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener">
            {r.cta.button} <ArrowUpRight />
            <span className="visually-hidden"> ({r.cta.newTab})</span>
          </a>
          <button type="button" className="tc-cta__again" onClick={onAgain}>
            {r.cta.again}
          </button>
        </div>
      </div>
    </section>
  );
}

export function TrackingChecker({ lang, t }: { lang: Locale; t: T }) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const input = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim() || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/tools/tracking-checker/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json().catch(() => ({ error: "failed" }));
      if (!res.ok || data.error) {
        const key = (data.error in t.errors ? data.error : "failed") as keyof T["errors"];
        setError(fill(t.errors[key], { s: data.status ?? "" }));
        setReport(null);
      } else {
        setReport(data as Report);
      }
    } catch {
      setError(t.errors.failed);
    } finally {
      setBusy(false);
    }
  }

  const again = () => {
    setReport(null);
    setUrl("");
    input.current?.focus();
    input.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="tc">
      <form className="tc-form" onSubmit={submit} noValidate>
        <label className="visually-hidden" htmlFor="tc-url">
          {t.form.label}
        </label>
        <input
          ref={input}
          id="tc-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder={t.form.placeholder}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "tc-error" : "tc-note"}
        />
        <button className="btn btn--solid" type="submit" disabled={busy} aria-busy={busy || undefined}>
          {busy ? t.form.busy : t.form.button}
        </button>
      </form>
      {error ? (
        <p className="tc-error" id="tc-error" role="alert">
          {error}
        </p>
      ) : (
        <p className="tc-note" id="tc-note">
          {t.form.note}
        </p>
      )}
      <ul className="tc-chips" aria-label={t.form.chips}>
        {(["gtm", "ga4", "ads", "meta", "tiktok"] as const).map((k) => (
          <li key={k}>
            {LOGOS[k]}
            {t.report.tags[k].name}
          </li>
        ))}
      </ul>
      {report && <ReportView lang={lang} t={t} report={report} onAgain={again} />}
    </div>
  );
}
