"use client";
// React
import { useRef } from "react";

// Librerías externas
import { useTranslations } from "next-intl";
import { FaGithub, FaWhatsapp, FaBehance, FaLinkedinIn } from "react-icons/fa";

// Contacto
import { site } from "@/lib/site";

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

  const handleActiveChange = () => {};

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
        <HeroOne />
        <HeroTwo />
        <HeroThree />
      </HeroCarousel>
      <div className="actions absolute bottom-[9%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-5 text-secondary">
        <ul className="flex flex-row gap-5 text-xl">
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="block p-1 -m-1">
              <FaGithub aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={site.links.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" className="block p-1 -m-1">
              <FaBehance aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="block p-1 -m-1">
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </li>
        </ul>
        <a
          href={site.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp min-w-fit bg-secondary px-8 py-3 rounded-full hover:bg-secondary/90 flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-sm"
        >
          {t("contactButton")} <FaWhatsapp aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
