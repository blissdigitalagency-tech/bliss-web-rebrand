import type { MetadataRoute } from "next";
import { locales, siteUrl, type Locale } from "@/i18n/config";
import { getCaseStudies, getPosts, translations } from "@/lib/content";
import { COMING_SOON } from "@/lib/launch";

// Rebuilt in the background every 12 hours, so scheduled posts appear on
// their day without a new deploy (see isPublished in src/lib/content.ts)
export const revalidate = 43200;

// Every page in both languages, with links between the translations
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (paths: Partial<Record<Locale, string>>, lastModified?: string) => {
    const languages: Record<string, string> = Object.fromEntries(Object.entries(paths).map(([l, p]) => [l, `${siteUrl}/${l}${p}`]));
    // Homepage: "/" redirects by browser language, so it is the x-default (as in src/lib/seo.ts)
    if (paths.en === "") languages["x-default"] = `${siteUrl}/`;
    return Object.entries(paths).map(([l, p]) => ({
      url: `${siteUrl}/${l}${p}`,
      lastModified: lastModified ? new Date(lastModified) : undefined,
      alternates: { languages },
    }));
  };
  const everywhere = (path: string) => Object.fromEntries(locales.map((l) => [l, path]));

  // Sections showing a "Coming soon" placeholder are left out (src/lib/launch.ts)
  const pages = ["", "/about", "/services", "/services/google-ads", "/services/website", "/services/social-media", ...(COMING_SOON.cases ? [] : ["/case-studies"]), ...(COMING_SOON.blog ? [] : ["/blog"]), "/contact", "/privacy"].flatMap((p) =>
    entry(everywhere(p)),
  );

  // One entry per article, linked to its translation when there is one
  const articles = <T extends { slug: string; date: string; translationOf?: string }>(
    list: (l: Locale) => T[],
    base: string,
  ) => {
    const seen = new Set<string>();
    return locales.flatMap((l) =>
      list(l).flatMap((item) => {
        const key = `${l}:${item.slug}`;
        if (seen.has(key)) return [];
        const t = translations(list, l, item.slug);
        Object.entries(t).forEach(([tl, s]) => seen.add(`${tl}:${s}`));
        return entry(Object.fromEntries(Object.entries(t).map(([tl, s]) => [tl, `${base}/${s}`])), item.date);
      }),
    );
  };

  // Free tools (src/lib/ai-readiness-page.ts builds the AI Readiness Check)
  const tools = ["/tools/ai-readiness", "/tools/roas-calculator", "/tools/tracking-checker"].flatMap((p) => entry(everywhere(p), "2026-11-11"));

  return [...pages, ...tools,...(COMING_SOON.cases ? [] : articles(getCaseStudies, "/case-studies")), ...(COMING_SOON.blog ? [] : articles(getPosts, "/blog"))];
}
