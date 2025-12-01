"use client";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import styles from "./WhatIDo.module.css";
import { Kode_Mono } from "next/font/google";

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

const WhatIDo = () => {
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top 50%",
      end: "top 20%",
      scrub: 1,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".serviceHeader");
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` });
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` });
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` });
      },
    });

    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top 20%",
      end: `+=${window.innerHeight * 0.7}`,
      pin: true,
      scrub: 1,
      pinSpacing: true,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".serviceHeader");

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
      },
    });
  }, []);

  const Text = ({ className }: { className?: string }) => {
    return (
      <div
        className={`
      ${className || ""}
      relative
      w-full
      will-change-transform
      text-center 
      ${kodeMono.className}
      serviceHeader
       `}
      >
        <span
          className={`
          block
          font-bold
          tracking-tighter
          [word-spacing:-2rem]
          leading-[0.75]
          
          /* La magia está aquí */
          text-[clamp(6rem,15vmin+4rem,28rem)]
          md:text-[clamp(8rem,18vmin+5rem,35rem)]
          
          /* Fallback por si alguien tiene vmin desactivado (raro) */
          text-[clamp(6rem,12vw+2rem,28rem)]
          md:text-[clamp(8rem,15vw+3rem,35rem)]
        `}
          data-original="I AM"
        >
          I AM
        </span>
      </div>
    );
  };

  return (
    <section
      id="services-section"
      className="relative w-full flex flex-col justify-end"
    >
      <Text className="translate-x-[100%] translate-y-0" />
      <Text className="translate-x-[-100%] translate-y-0 z-2" />
      <Text className="translate-x-[100%] translate-y-0" />
    </section>
  );
};

export default WhatIDo;
