import { routing } from "@/i18n/routing";

/**
 * Single source of truth for identity, contact channels and URL resolution.
 *
 * The canonical origin comes from NEXT_PUBLIC_SITE_URL. Temporary Vercel
 * domains (VERCEL_URL, preview URLs) are never used, so preview deployments
 * can't emit canonical URLs that point to themselves.
 */

const PRODUCTION_FALLBACK_URL = "https://portfolio-angelo-zar.vercel.app";

function normalizeOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    return url.origin;
  } catch {
    return null;
  }
}

export const siteUrl =
  normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? PRODUCTION_FALLBACK_URL;

/**
 * Only production deployments are indexable. On Vercel, VERCEL_ENV is
 * "production" | "preview" | "development". Outside Vercel, a production
 * build is treated as indexable.
 */
export const isIndexable = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const site = {
  name: "Ángel Zárate",
  role: "Design Engineer",
  location: "Buenos Aires, Argentina",
  email: "zar.armandoangel@gmail.com",
  phoneDisplay: "+54 9 11 2609-0438",
  links: {
    whatsapp: "https://wa.me/5491126090438",
    email: "mailto:zar.armandoangel@gmail.com",
    linkedin: "https://www.linkedin.com/in/aazarate/",
    github: "https://github.com/Andromata",
    behance: "https://www.behance.net/AngelloZar",
  },
} as const;

export type Locale = (typeof routing.locales)[number];

export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  es: "es_AR",
  de: "de_DE",
  it: "it_IT",
  fr: "fr_FR",
};

/** Path for a locale, honoring localePrefix "as-needed". `path` starts with "/". */
export function localePath(locale: Locale, path: string = "/"): string {
  const clean = path === "/" ? "" : path;
  if (locale === routing.defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

export function localeUrl(locale: Locale, path: string = "/"): string {
  return `${siteUrl}${localePath(locale, path)}`;
}

/** hreflang map for a route, including x-default. */
export function languageAlternates(path: string = "/"): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = localeUrl(locale, path);
  }
  languages["x-default"] = localeUrl(routing.defaultLocale, path);
  return languages;
}

/**
 * Open Graph fields shared by nested routes. A route that defines its own
 * `openGraph` replaces the layout's, so it spreads these to keep the
 * site name and the generated /[locale]/opengraph-image.
 */
export function sharedSocialImage(locale: Locale) {
  const image = {
    url: `${siteUrl}/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${site.name} — ${site.role}`,
  };
  return {
    openGraph: { siteName: site.name, images: [image] },
    twitter: { images: [image] },
  };
}
