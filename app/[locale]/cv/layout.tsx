import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { languageAlternates, localeUrl, ogLocales, sharedSocialImage } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "metadata" });

  const social = sharedSocialImage(locale);

  return {
    title: t("cvTitle"),
    description: t("cvDescription"),
    alternates: {
      canonical: localeUrl(locale, "/cv"),
      languages: languageAlternates("/cv"),
    },
    openGraph: {
      ...social.openGraph,
      type: "profile",
      title: t("cvTitle"),
      description: t("cvDescription"),
      url: localeUrl(locale, "/cv"),
      locale: ogLocales[locale],
    },
    twitter: { card: "summary_large_image", ...social.twitter },
  };
}

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return children;
}
