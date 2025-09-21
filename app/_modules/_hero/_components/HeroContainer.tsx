"use client";

import Image from "next/image";
import Spotlight from "./Spotlight";
import HeroSlider from "./HeroSliders";
import Actions from "./Actions";
import Highlights from "./Highlights";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type Slide = {
  title: string;
  kicker?: string;
};

export default function HeroContainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const coloredRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);

  const slides: Slide[] = [
    { title: "Diseño de aplicaciones web", kicker: "Aplicaciones pensadas a lo grande" },
    { title: "Identidad visual e interactividad", kicker: "Hacer que tu marca se sienta viva en cada interacción." },
    { title: "Branding, marketing y SEO", kicker: "Estrategias que no solo atraen miradas, sino que dejan huella" },
  ];

  useGSAP(() => {
    gsap.to(imageRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "clamp(top bottom)",
        end: "bottom top",
        scrub: true
      }
    });

     // Animación de coloredRef al montar
     if (coloredRef.current) {
      gsap.fromTo(
        coloredRef.current,
        { opacity: 0},
        {
          opacity: 1,
          duration: 3,
          ease: "power3.out",
        }
      );
    }

  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden h-[96dvh] w-full rounded-md"
    >
      {/* Imagen con parallax */}
      <div
        ref={imageRef}
        className="absolute top-[20%] right-0 h-[1200px] w-[800px] translate-y-0 will-change-transform"
      >
          <Image
            src="/images/angello.png"
            alt="Armando Angello - Desarrollador Frontend"
            fill
            className="object-cover aspect-3/2"
            priority
          />
      </div>

      {/* <Spotlight /> */}
      <div
        ref={contentRef}
        className="relative z-20 h-full w-full flex flex-col justify-around sm:justify-center bg-none px-[5%]"
      >
        {/* <p className="max-w-max inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-lg font-light text-zinc-300 mb-1">
          Disponible — Senior Frontend & Tech Lead
        </p> */}
        <div className="w-full flex flex-col gap-6">
          <h1 className="text-8xl font-thin text-white w-[500px]">Freelance, Graphic Design, Web Development & Branding</h1>
          {/* <HeroSlider slides={slides} /> */}
          
          <Actions />
        </div>
      </div>
      {/* Contenido principal */}
      <div ref={coloredRef} className="absolute top-0 left-0 z-10 h-full w-full bg-[linear-gradient(135deg,theme(colors.indigo.500)_5%,transparent_95%)]"/>
      

      <div
        ref={highlightsRef}
        className="absolute bottom-5 right-5 z-10 opacity-0 sm:opacity-100"
      >
        <Highlights />
      </div>
    </div>
  );
}
