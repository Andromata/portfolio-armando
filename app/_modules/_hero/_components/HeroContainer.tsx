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
  const grainRef = useRef<SVGSVGElement>(null);
  const dotsRef = useRef<SVGSVGElement>(null);

  const slides: Slide[] = [
    { title: "Diseño de aplicaciones web", kicker: "Aplicaciones pensadas a lo grande" },
    { title: "Identidad visual e interactividad", kicker: "Hacer que tu marca se sienta viva en cada interacción." },
    { title: "Branding, marketing y SEO", kicker: "Estrategias que no solo atraen miradas, sino que dejan huella" },
  ];

  useGSAP(() => {
    // Timeline principal para el timelapse
    const tl = gsap.timeline();

    // 1. Primero aparece el fondo con grano (0-2 segundos)
    if (coloredRef.current) {
      tl.fromTo(
        coloredRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 2,
          ease: "power2.out",
        },
        0 // Inicia inmediatamente
      );
    }

    // 2. Luego aparece la imagen con un delay (2-5 segundos)
    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 3,
          ease: "power3.out",
        },
        0.5// Inicia después de 2 segundos
      );
    }

    // 3. Finalmente aparece el contenido (5-8 segundos)
    if (contentRef.current) {
      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 2,
          ease: "power3.out",
        },
        1 // Inicia después de 5 segundos
      );
    }

    // Animación de parallax para la imagen (después del timelapse inicial)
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

    // Animaciones continuas del grano (se inician después del timelapse)
    if (grainRef.current) {
      // Delay para que inicie después del timelapse
      gsap.delayedCall(8, () => {
        gsap.to(grainRef.current, {
          x: "+=2",
          y: "+=1",
          rotation: "+=0.5",
          duration: 8,
          ease: "none",
          repeat: -1,
          yoyo: true
        });

        // Animación de la opacidad del grano
        gsap.to(grainRef.current, {
          opacity: 0.6,
          duration: 4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      });
    }

    // Animación de los puntos aleatorios (se inician después del timelapse)
    if (dotsRef.current) {
      gsap.delayedCall(8, () => {
        const dots = dotsRef.current?.querySelectorAll('circle');
        dots?.forEach((dot, index) => {
          gsap.to(dot, {
            x: Math.random() * 4 - 2,
            y: Math.random() * 4 - 2,
            opacity: Math.random() * 0.4 + 0.1,
            duration: Math.random() * 3 + 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: Math.random() * 2
          });
        });
      });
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
        className="absolute top-[30%] right-0 h-[1200px] w-[800px] translate-y-0 will-change-transform opacity-0"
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
        className="relative z-20 h-full w-full flex flex-col justify-around sm:justify-center bg-none px-[5%] opacity-0"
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
      {/* Fondo con gradiente y textura granular animada */}
       <div
         ref={coloredRef}
         className="absolute top-0 left-0 z-10 h-full w-full bg-[linear-gradient(135deg,theme(colors.indigo.500)_5%,transparent_95%)] opacity-0"
       >
        {/* SVG con grano aleatorio y animado */}
        <svg
          ref={grainRef}
          className="absolute inset-0 w-full h-full opacity-40 mix-blend-overlay"
          viewBox="0 0 800 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="grain" x="-50%" y="-50%" width="200%" height="200%">
              <feTurbulence
                baseFrequency="0.65"
                numOctaves="3"
                result="noise"
                seed="1"
              />
              <feColorMatrix
                in="noise"
                type="saturate"
                values="0"
                result="monoNoise"
              />
              <feComponentTransfer in="monoNoise" result="grain">
                <feFuncA type="discrete" tableValues="0 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5 .5" />
              </feComponentTransfer>
              <feComposite in="grain" in2="SourceGraphic" operator="multiply" />
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="transparent" filter="url(#grain)" />
        </svg>

        {/* Capa adicional de puntos aleatorios */}
        <svg
          ref={dotsRef}
          className="absolute inset-0 w-full h-full opacity-30 mix-blend-soft-light"
          viewBox="0 0 800 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          {Array.from({ length: 200 }, (_, i) => {
            const x = Math.random() * 800;
            const y = Math.random() * 600;
            const size = Math.random() * 0.8 + 0.2;
            const opacity = Math.random() * 0.3 + 0.1;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={size}
                fill="rgba(255,255,255,0.1)"
                opacity={opacity}
              />
            );
          })}
        </svg>
      </div>


      <div
        ref={highlightsRef}
        className="absolute bottom-5 right-5 z-10 opacity-0 sm:opacity-100"
      >
        <Highlights />
      </div>
    </div>
  );
}
