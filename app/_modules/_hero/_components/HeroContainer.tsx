"use client"

import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import Spotlight from "./Spotlight";
import HeroSlider from "./HeroSliders";
import Actions from "./Actions";
import Highlights from "./Highlights";
import { useLenisParallax } from "../../../../hooks/useLenisParallax";

type Slide = {
  title: string
  kicker?: string
};

export default function HeroContainer() {
  // Ahora esto es un motionValue
  const parallaxOffset = useLenisParallax({ speed: 0.3 })

  // Si quieres limitar el rango de movimiento, puedes mapearlo:
  const y = useTransform(parallaxOffset, [0, 1000], [0, -600])
  
  const slides: Slide[] = [
    { title: "Diseño de aplicaciones web", kicker: "Aplicaciones pensadas a lo grande" },
    { title: "Identidad visual e interactividad", kicker: "Hacer que tu marca se sienta viva en cada interacción." },
    { title: "Branding, marketing y SEO", kicker: "Estrategias que no solo atraen miradas, sino que dejan huella" },
  ]

  return (
    <div className="relative overflow-hidden w-full flex h-[450px] sm:h-[400px] lg:h-[700px]">
      {/* Contenedor de la imagen con dimensiones específicas y efecto parallax */}
      <div className="absolute top-0 right-0 w-[30%] h-[700px] sm:w-[30%] sm:h-[700px] lg:w-[500px] lg:h-[1000px] xl:w-[800px] xl:h-[1200px] overflow-hidden">
        <motion.div 
          className="w-full h-full"
          style={{
            y, // 👈 ahora es un motionValue, Framer Motion lo interpreta perfecto
          }}
        >
          <Image
            src="/images/angello.png"
            alt="Armando Angello - Desarrollador Frontend"
            fill
            className="object-cover aspect-3/2"
            priority
          />
        </motion.div>
      </div>
      <Spotlight />
      <div className="relative z-10 h-full w-full flex flex-col justify-around sm:justify-center bg-linear-to-r from-indigo-500 from-5% to-transparent to-95% p-5 md:p-10">
        <p className="max-w-max inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 mb-1">
          Disponible — Senior Frontend & Tech Lead
        </p>
        <div className="w-full flex flex-col">
          <HeroSlider slides={slides} />
          <Actions />
        </div>
      </div>
      <div className="absolute bottom-5 right-5 z-10 opacity-0 sm:opacity-100">
        <Highlights />
      </div>
    </div>
  )
}