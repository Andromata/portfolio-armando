import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/hooks/SmoothScroll";
import { Inter, Space_Grotesk, League_Spartan } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Navbar, Menu, ProgressBar } from "../_modules/Fixed/components";
import { MenuProvider } from "../_modules/Fixed/context";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
  display: "swap",
});

// Space Grotesk - Para headings y párrafos
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// League Spartan - Para display headings (superbold)
const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-league-spartan",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio - Armando",
  description: "Portfolio personal de Armando",
};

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

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <body
        className={`bg-black text-white bodyClass ${inter.className} ${spaceGrotesk.variable} ${leagueSpartan.variable}`}
        suppressHydrationWarning={true}
      >
        <SmoothScroll>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <MenuProvider>
              <Navbar />
              <Menu />
              <ProgressBar />
              {children}
            </MenuProvider>
          </NextIntlClientProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
