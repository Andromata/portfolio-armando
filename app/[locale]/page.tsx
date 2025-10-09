'use client'

import { useGSAP } from '@gsap/react'
import AnimatedText from '../_modules/animatedText/components/AnimatedText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import gsap from 'gsap'

import { useTranslations } from 'next-intl'
import { Hero } from '../_modules/hero'
import { ProgressBar } from '../_modules/Fixed'
import { About } from '../_modules/about'
import { WhatIDo } from '../_modules/whatIDo'

export default function Home() {


  const tAbout = useTranslations('default.about')


  useGSAP(() => {
    const workItemImage = document.querySelector('.work-item-img') as HTMLDivElement;
    const workItemName = document.querySelector('.work-item-name h1') as HTMLDivElement;

    const split = SplitText.create(workItemName, {
      type: "chars",
      mask: "chars",
    });

    gsap.set(split.chars, { y: "125%" });

    split.chars.forEach((char, index) => {
      ScrollTrigger.create({
        trigger: ".work-item",
        start: `top+=${index * 25 - 250} top`,
        end: `top+=${index * 25 - 100} top`,
        scrub: 1,
        animation: gsap.fromTo(
          char, {
          y: "125%"
        },
          {
            y: "0%",
            ease: "none",
          }
        )
      });
    });

    ScrollTrigger.create({
      trigger: ".work-item",
      start: "top bottom",
      end: "top top",
      scrub: 0.5,
      animation: gsap.fromTo(
        workItemImage, {
        clipPath: "polygon(25% 25%, 75% 40%, 100% 100%, 0% 100%)",
        transform: "translateY(50%)"
      },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "none",
          y: "0%",
        }
      )
    });

  }, []);

  return (
    <main id="main" className="min-h-screen w-full overflow-hidden bg-[#000000]">
      <ProgressBar />
      <Hero />
      <WhatIDo />
      {/* <About /> */}

      <section id="services-copy" className="services-copy">
        <AnimatedText containerId="#services-copy">
          A multidisciplinary professional combining expertise in programming and graphic design, focused on building seamless digital experiences. Passionate about co-creating identities that connect ideas, visuals, and technology to deliver meaningful impact.
        </AnimatedText>
      </section>

      <section className="w-full p-[8rem] mt-[500px]">
        <div className="rounded-2xl overflow-hidden w-[300px] h-[300px]"><img className="object-cover object-[10%_0%]" src="profile-two.png" /></div>
      </section>

    </main>
  )
}
