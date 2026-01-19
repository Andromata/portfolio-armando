"use client";
// React
import { useRef, useState } from "react";

// Librerías externas
import { useTranslations } from "next-intl";
import { FaGithub, FaWhatsapp, FaBehance, FaLinkedinIn } from "react-icons/fa";

// Navegación
import { Link } from "@/i18n/navigation";

// Hooks
import { useResponsiveRadius } from "../hooks/useResponsiveRadius";

// Componentes
import HeroCarousel from "./HeroCarousel";
import { HeroOne, HeroTwo, HeroThree } from "./Heros";
import AnimatedOverlay from "@/app/gsap-components/AnimatedOverlay";

const Hero = () => {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLDivElement>(null);

  // Hook personalizado para obtener el radio responsivo
  const radius = useResponsiveRadius();

  const handleActiveChange = (index: number) => {
  };

  return (
    <section
      id="home-container"
      ref={sectionRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-background"
    >
      {/* Overlay secondary que sube desde abajo */}
      <AnimatedOverlay
        containerRef={sectionRef}
        bgColor="bg-secondary"
        zIndex="z-10"
      />
      <HeroCarousel onActiveChange={handleActiveChange} radius={radius}>
        <HeroTwo />
        <HeroOne />
        <HeroThree />
      </HeroCarousel>
      <div className="actions absolute bottom-[9%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-5 text-secondary">
        <div className="flex flex-row gap-5 text-xl">
          <Link href="https://github.com/Andromata" target="_blank">
            <FaGithub />
          </Link>
          <Link href="https://www.behance.net/AngelloZar" target="_blank">
            <FaBehance />
          </Link>
          <Link href="https://www.linkedin.com/in/aazarate/" target="_blank">
            <FaLinkedinIn />
          </Link>
        </div>
        <button className="min-w-fit bg-secondary px-8 py-3 rounded-full hover:bg-secondary/90 transition-colors">
          <Link
            href="https://wa.me/393447158981"
            target="_blank"
            className="whatsapp rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-sm"
          >
            {t("contactButton")} <FaWhatsapp />
          </Link>
        </button>
      </div>
    </section>
  );
};

export default Hero;
