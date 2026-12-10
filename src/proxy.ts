// Sends addresses without a language (/, /about, /blog/...) to /en or /id,
// based on the visitor's browser language. Indonesian browsers get /id;
// everyone else gets English.
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, LOCALE_HEADER, locales, type Locale } from "@/i18n/config";

function preferred(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) {
    // "in" is the old code for Indonesian that some devices still send
    const code = lang === "in" ? "id" : lang;
    if ((locales as readonly string[]).includes(code)) return code as Locale;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (locale) {
    // Tell the 404 page (src/app/global-not-found.tsx) which language this
    // address is in. It renders outside the [lang] layout, so it can't read
    // the language from the route itself.
    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, locale);
    return NextResponse.next({ request: { headers } });
  }
  request.nextUrl.pathname = `/${preferred(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, the API, the Keystatic editor, the tools' API and fonts (under
  // /tools; the tool pages themselves live under /en and /id) and any file with an extension
  matcher: ["/((?!_next|api|keystatic|tools/|.*\\..*).*)"],
};
