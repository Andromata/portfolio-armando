'use client'

import { useGSAP } from '@gsap/react'
import AnimatedText from '../_modules/animatedText/components/AnimatedText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import gsap from 'gsap'

import { useTranslations } from 'next-intl'
import { Hero } from '../_modules/hero'
import { Navbar, ProgressBar } from '../_modules/Fixed'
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
