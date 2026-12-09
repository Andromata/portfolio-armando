import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getCaseStudy, publishedCaseStudies } from "@/lib/content/work";
import { languageAlternates, localeUrl, ogLocales, sharedSocialImage, type Locale } from "@/lib/site";
import CaseStudy from "@/app/_modules/3-work/components/CaseStudy";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    publishedCaseStudies().map((entry) => ({ locale, slug: entry.slug }))
  );
}

// Draft or unknown slugs are 404, never generated on demand.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: requested, slug } = await params;
  const entry = getCaseStudy(slug);
  if (!entry || !hasLocale(routing.locales, requested)) return {};
  const locale: Locale = requested;
  const t = await getTranslations({ locale, namespace: `work.projects.${slug}` });
  const path = `/work/${slug}`;

  const social = sharedSocialImage(locale);

  return {
    title: t("title"),
    description: t("summary"),
    alternates: {
      canonical: localeUrl(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      ...social.openGraph,
      type: "article",
      title: `${t("title")} — ${t("headline")}`,
      description: t("summary"),
      url: localeUrl(locale, path),
      locale: ogLocales[locale],
    },
    twitter: {
      ...social.twitter,
      card: "summary_large_image",
      title: t("title"),
      description: t("summary"),
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const entry = getCaseStudy(slug);
  if (!entry) notFound();

  return (
    <main id="main" data-nav-surface="light" className="min-h-screen w-full overflow-x-clip">
      <CaseStudy entry={entry} />
    </main>
  );
}
