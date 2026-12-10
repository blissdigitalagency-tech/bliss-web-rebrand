import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/config";
import { absolute, pageMetadata } from "@/lib/seo";
import { lastUpdated } from "@/lib/updated";
import { rich } from "@/components/Rich";
import { ButtonIcon, Cta, Eyebrow } from "@/components/sections";
import { Faq } from "@/components/client";
import { TrackingChecker } from "@/components/tracking-checker";

export async function generateMetadata({ params }: PageProps<"/[lang]/tools/tracking-checker">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta.tracking;
  return pageMetadata({ locale: lang, title: t.title, description: t.description, paths: "/tools/tracking-checker" });
}

export default async function TrackingCheckerPage({ params }: PageProps<"/[lang]/tools/tracking-checker">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).tracking;
  const meta = getDictionary(lang).meta.tracking;
  const updated = lastUpdated(lang);
  const url = absolute(`/${lang}/tools/tracking-checker`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: meta.title,
      description: meta.description,
      url,
      inLanguage: lang,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
      publisher: { "@type": "Organization", name: "Bliss Digital", url: absolute("") },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
      })),
    },
  ];

  return (
    <>
      <article className="page tc-page" aria-labelledby="page-title">
        <header className="article__head">
          <Eyebrow end>
            {t.eyebrow} &middot;{" "}
            <span className="roas-page__updated">
              {t.updated} <time dateTime={updated.iso}>{updated.label}</time>
            </span>
          </Eyebrow>
          <h1 className="article__title" id="page-title" data-reveal>
            {rich(t.title)}
          </h1>
          <p className="article__lede" data-reveal>
            {rich(t.lede)}
          </p>
          <div className="roas-page__actions" data-reveal>
            <Link className="btn btn--solid" href={`/${lang}/contact`}>
              {t.actions.primary} <ButtonIcon />
            </Link>
            <Link className="btn btn--outline" href={`/${lang}/services/google-ads`}>
              {t.actions.secondary}
            </Link>
          </div>
        </header>

        <TrackingChecker lang={lang} t={t} />
      </article>

      <section className="faq" aria-labelledby="tc-faq-title">
        <div className="faq__inner">
          <div className="faq__side">
            <Eyebrow left>{t.faq.eyebrow}</Eyebrow>
            <div className="faq__intro" data-reveal>
              <h2 className="faq__title" id="tc-faq-title">
                {t.faq.title}
              </h2>
            </div>
          </div>
          <Faq items={t.faq.items} />
        </div>
      </section>

      {/* For search engines and AI answers: the checker as a free web app, and the questions above */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Cta lang={lang} title={t.cta.title} titleEm={t.cta.titleEm} button={t.cta.button} />
    </>
  );
}
