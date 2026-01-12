"use client";
// React
import { useRef } from "react";

// Librerías externas
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { FaGithub, FaWhatsapp, FaBehance, FaLinkedinIn } from "react-icons/fa";

// Navegación
import { Link } from "@/i18n/navigation";

// Hooks
import { useInView } from "@/app/hooks/useInView";
import { useResponsiveRadius } from "../hooks/useResponsiveRadius";

// Componentes
import HeroCarousel from "./HeroCarousel";
import { HeroOne, HeroTwo, HeroThree } from "./Heros";

const Home = () => {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  // Hook personalizado para detectar visibilidad
  const isInView = useInView(sectionRef, {
    threshold: 0.3,
    triggerOnce: false,
  });

  // Hook personalizado para obtener el radio responsivo
  const radius = useResponsiveRadius();

  useGSAP(() => {
    if (!overlayRef.current || !isInView || hasAnimated.current) return;

    hasAnimated.current = true;
    const tl = gsap.timeline();
    // Estado inicial: completamente oculto
    tl.set(overlayRef.current, {
      clipPath: "ellipse(100% 0% at 50% 110%)",
      opacity: 1,
    });

    // Animación: sube con curva convexa (⌣) hasta ocupar ~20% desde abajo
    tl.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      opacity: 1,
      duration: 1.5,
      ease: "power4.out",
    });

    const subtleMovements = gsap.timeline({ repeat: -1 });

    // Movimiento 1: Ligero desplazamiento horizontal y vertical
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      duration: 1,
      ease: "sine.inOut",
    });

    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(102% 5.5% at 52% 99.5%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 2: Desplazamiento hacia la izquierda y arriba
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(98% 7.8% at 48% 100.2%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 3: Vuelve al centro con ligera variación
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(100% 5% at 50% 100%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 4: Desplazamiento hacia la derecha
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(101% 7.3% at 51.5% 99.8%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Vuelve al estado base
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Agregar la timeline de movimientos sutiles a la principal después del crecimiento
    tl.add(subtleMovements);
  }, [isInView]);

  const handleActiveChange = (index: number) => {
    console.log("Card activa:", index);
  };

  return (
    <section
      id="home-container"
      ref={sectionRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-background"
    >
      {/* Overlay secondary que sube desde abajo */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-secondary z-10 opacity-0"
      />
      <HeroCarousel onActiveChange={handleActiveChange} radius={radius}>
        <HeroOne />
        <HeroTwo />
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

export default Home;
