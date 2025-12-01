"use client"
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import styles from "./WhatIDo.module.css";
import { Kode_Mono } from "next/font/google";

const kodeMono = Kode_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-kode-mono',
  display: 'swap',
  fallback: ['Courier New', 'Courier', 'monospace'],
});

const WhatIDo = () => {


  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top 50%",
      end: "top 20%",
      scrub: 1,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".service-header");
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` })
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` })
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` })
      }
    });

    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top 20%",
      end: `+=${window.innerHeight * 0.7}`,
      pin: true,
      scrub: 1,
      pinSpacing: true,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".service-header");

        if (self.progress < 0.5) {
          const yProgress = self.progress / 0.5;
          gsap.set(headers[0], { y: `${yProgress * 100}%`, opacity: 1 });
          gsap.set(headers[1], { y: "0%", opacity: 1 });
          gsap.set(headers[2], { y: `${yProgress * -100}%`, opacity: 1 });
        } else {
          gsap.set(headers[0], { y: "100%", opacity: 0 });
          gsap.set(headers[1], { y: "0%", opacity: 0 });

          const scaleProgress = (self.progress - 0.5) / 0.5;
          const minScale = window.innerWidth < 900 ? 0.4 : 0.2;
          const scale = 1 - scaleProgress * (1 - minScale);
          const yOrigin = -100;
          const moveDown = `${yOrigin + scaleProgress * 100}%`;
          gsap.set(headers[2], { scale, y: moveDown });
        }
      }
    });

  }, []);

  const Text = () => {
    return (
      <div className={`service-header ${styles.servicesHeader} text-center ${kodeMono.className}`}>
        <span 
        className="
        text-[10rem]
        leading-[0.7]
        md:text-[15rem]
        [word-spacing:-30px] 
        tracking-tighter 
        font-bold"
        data-original="I AM">
          I AM
        </span>
      </div>
    )
  }

  return (
    <section id="services-section" className={styles.services}>
      <Text />
      <Text />
      <Text />
    </section>
  );
};

export default WhatIDo;