import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/hooks/SmoothScroll";
import { Space_Grotesk, League_Spartan } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Navbar, Menu } from "../_modules/Fixed/components";
import { MenuProvider } from "../_modules/Fixed/context";
import { WindowSizeProvider } from "@/app/hooks";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  isIndexable,
  languageAlternates,
  localeUrl,
  ogLocales,
  site,
  siteUrl,
  type Locale,
} from "@/lib/site";

// Space Grotesk - Font principal (reducir pesos)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Solo los pesos esenciales
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true, // Precargar font principal
  fallback: ["system-ui", "sans-serif"],
});

// League Spartan - Para display headings (reducir pesos)
const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["700", "900"], // Solo los pesos bold
  variable: "--font-league-spartan",
  display: "swap",
  preload: false, // No precargar, cargar bajo demanda
  fallback: ["Impact", "sans-serif"],
});

// League Spartan variable (wght 100–900). Candidate face for the hero MOTION
// scene, evaluated against the original Adobe Fonts variable Space Grotesk.
// Only downloaded when an element actually uses it.
const leagueSpartanVariable = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan-vf",
  display: "swap",
  preload: false,
  fallback: ["Impact", "sans-serif"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale: Locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s — ${site.name}` },
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    alternates: {
      canonical: localeUrl(locale, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: localeUrl(locale, "/"),
      locale: ogLocales[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    // Readable noindex on every non-production deployment, independent of robots.txt.
    robots: isIndexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const messages = (await import(`@/messages/${locale}.json`)).default;
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <html lang={locale}>
      <body
        className={`bg-black text-white bodyClass ${spaceGrotesk.className} ${spaceGrotesk.variable} ${leagueSpartan.variable} ${leagueSpartanVariable.variable}`}
        suppressHydrationWarning={true}
      >
        <a href="#main" className="skip-link">
          {tNav("skipToContent")}
        </a>
        <SmoothScroll>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <WindowSizeProvider>
              <MenuProvider>
                <Navbar />
                <Menu />
                {children}
              </MenuProvider>
            </WindowSizeProvider>
          </NextIntlClientProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
