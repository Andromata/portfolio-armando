'use client'

import { useGSAP } from '@gsap/react'
import AnimatedText from '../components/AnimatedText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import gsap from 'gsap'
import { useTranslations } from 'next-intl'

export default function Home() {

  const t = useTranslations('home')

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: ".services",
      start: "top bottom",
      end: "top top",
      scrub: 1,
      onUpdate: (self) => {
        const headers = document.querySelectorAll('.services-header');
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` })
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` })
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` })
      }
    });

    ScrollTrigger.create({
      trigger: ".services",
      start: "top top",
      end: `+=${window.innerHeight * 1.99}`,
      pin: true,
      scrub: 1,
      pinSpacing: false,
      onUpdate: (self) => {
        const headers = document.querySelectorAll('.services-header');

        if (self.progress < 0.5) {
          const yProgress = self.progress / 0.5;
          console.log(yProgress, 'yProgress');
          gsap.set(headers[0], { y: `${yProgress * 100}%` });
          gsap.set(headers[2], { y: `${yProgress * -100}%` });
        } else {
          gsap.set(headers[0], { y: "100%" });
          gsap.set(headers[2], { y: "-100%" });

          const scaleProgress = (self.progress - 0.5) / 0.5;
          const minScale = window.innerWidth < 1000 ? 0.3 : 0.1;
          const scale = 1 - scaleProgress * (1 - minScale);

          headers.forEach((header) => gsap.set(header, { scale }));
        }
      }
    });

  }, []);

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
    <main className="min-h-screen">

      <section className="hero">
        <h1 className="text-white text-8xl/1 font-bold uppercase">{t('header')}</h1>
      </section>

      <section className="work-item">
        <div className="work-item-img"><img className="object-cover object-[10%_0%]" src="profile-one.png" /></div>
        <div className="work-item-name"><h1 className="text-white text-8xl/1 font-bold uppercase">UX/UI Designer</h1></div>
      </section>

      <section className="about">
        <AnimatedText className="animate-text">
          A multidisciplinary professional combining expertise in programming and graphic design, focused on building seamless digital experiences. Passionate about co-creating identities that connect ideas, visuals, and technology to deliver meaningful impact.
        </AnimatedText>
      </section>

      <section className="services">
        <div className="services-header"><img src="whatido.svg" /></div>
        <div className="services-header"><img src="whatido.svg" /></div>
        <div className="services-header"><img src="whatido.svg" /></div>
      </section>

      <section className="services-copy">
        <AnimatedText className="animate-text">
          A multidisciplinary professional combining expertise in programming and graphic design, focused on building seamless digital experiences. Passionate about co-creating identities that connect ideas, visuals, and technology to deliver meaningful impact.
        </AnimatedText>
      </section>

      <section className="outro">
        <div className="outro-img">
          <img src="profile-two.png" />
        </div>
      </section>

    </main>
  )
}
