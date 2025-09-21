// "use client"
import './globals.css'
import type { Metadata } from 'next'
import { Alumni_Sans } from 'next/font/google'

import { GsapProvider } from '@/hooks/GsapProvider'
import { MenuProvider } from './_modules/_layout/_context'
import { Menu } from './_modules/_layout'

const alumniSans = Alumni_Sans({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-alumni-sans',
})

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.dev',
  icons: {
    icon: '/placeholder.svg',
    shortcut: '/placeholder.svg',
    apple: '/placeholder.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
html {
  font-family: ${alumniSans.style.fontFamily};
  --font-sans: ${alumniSans.variable};
  --font-mono: ${alumniSans.variable};
}
        `}</style>
      </head>
      <body suppressHydrationWarning>
        <MenuProvider>
          <Menu>
            <GsapProvider>
              {children}
            </GsapProvider>
          </Menu>
        </MenuProvider>
      </body>
    </html>
  )
}
