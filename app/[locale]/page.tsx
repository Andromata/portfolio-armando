'use client'

import { Hero } from '../_modules/hero'
import { Navbar } from '../_modules/Fixed'
import { About } from '../_modules/about'
import { WhatIDo } from '../_modules/whatIDo'
import { Gallery } from '../_modules/gallery'

export default function Home() {

  return (
    <main id="main" className="min-h-screen w-full overflow-hidden bg-[#010000]">
      <Navbar />
      <Hero />
      <WhatIDo />
      <About />
      <Gallery />
    </main>
  )
}
