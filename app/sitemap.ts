import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { publishedCaseStudies } from "@/lib/content/work";
import { languageAlternates, localeUrl } from "@/lib/site";

/** One entry per route and locale, each with its hreflang alternates. Drafts are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "/", priority: 1 },
    ...publishedCaseStudies().map((entry) => ({ path: `/work/${entry.slug}`, priority: 0.8 })),
    { path: "/cv", priority: 0.5 },
  ];

  return paths.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      priority,
      alternates: { languages: languageAlternates(path) },
    }))
  );
}
