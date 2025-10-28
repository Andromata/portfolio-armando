import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '@/hooks/SmoothScroll';
import { Manrope } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { Navbar, Menu } from '../_modules/Fixed/components';
import { MenuProvider } from '../_modules/Fixed/context';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Portfolio - Armando',
  description: 'Portfolio personal de Armando',
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <body className={`bg-black text-white bodyClass ${manrope.className}`} suppressHydrationWarning={true}>
        <SmoothScroll>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <MenuProvider>
            <Navbar />
            <Menu />
            {children}
            </MenuProvider>
          </NextIntlClientProvider>
        </SmoothScroll>
      </body>
    </html>
  )
}