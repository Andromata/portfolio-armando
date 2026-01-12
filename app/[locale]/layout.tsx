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

export const metadata: Metadata = {
  title: "Armando Tazkuvel - Portfolio",
  description:
    "Frontend Developer & Creative Leader. Specialized in React, Next.js, GSAP animations and modern web experiences.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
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
        className={`bg-black text-white bodyClass ${spaceGrotesk.className} ${spaceGrotesk.variable} ${leagueSpartan.variable}`}
        suppressHydrationWarning={true}
      >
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
