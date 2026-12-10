// The 404 page for every missing address, including /en and /id ones: with
// the [lang] layout as the site's root, Next.js sends all 404s here. It skips
// the site layout, so it brings its own <html>, styles and fonts. The
// language comes from the header src/proxy.ts sets on /en and /id addresses;
// anything else gets English.
import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { jakarta, fragment } from "./fonts";
import { getDictionary, defaultLocale, hasLocale, htmlLang, LOCALE_HEADER, type Locale } from "@/i18n/config";
import { NotFoundView } from "@/components/NotFoundView";

async function requestLocale(): Promise<Locale> {
  const value = (await headers()).get(LOCALE_HEADER) ?? "";
  return hasLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await requestLocale();
  return { title: `${getDictionary(locale).notFound.title} | Bliss Digital`, robots: { index: false } };
}

export default async function GlobalNotFound() {
  const locale = await requestLocale();
  return (
    <html lang={htmlLang[locale]} className={`${jakarta.variable} ${fragment.variable}`}>
      <body>
        <main>
          <NotFoundView lang={locale} t={getDictionary(locale).notFound} />
        </main>
      </body>
    </html>
  );
}
