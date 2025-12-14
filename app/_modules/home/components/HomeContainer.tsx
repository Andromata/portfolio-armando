"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import HeroCarousel from "./HeroCarousel";
import { HeroOne, HeroTwo, HeroThree } from "./Heros";
import { Link } from "@/i18n/navigation";

const HomeContainer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!overlayRef.current) return;

    // Estado inicial: completamente oculto
    gsap.set(overlayRef.current, {
      clipPath: "ellipse(150% 0% at 50% 110%)",
      opacity: 1,
    });

    // Animación: sube con curva convexa (⌣) hasta ocupar ~20% desde abajo
    gsap.to(overlayRef.current, {
      clipPath: "ellipse(70% 10% at 50% 100%)",
      opacity: 1,
      duration: 1.5,
      ease: "power4.out",
    });
  }, []);

  const handleActiveChange = (index: number) => {
    console.log("Card activa:", index);
  };

  return (
    <section
      id="home-container"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-background"
    >
      {/* Overlay secondary que sube desde abajo */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-secondary z-10 opacity-0"
      />
      <HeroCarousel onActiveChange={handleActiveChange}>
        <HeroOne />
        <HeroTwo />
        <HeroThree />
      </HeroCarousel>
      <button className="absolute bottom-40 left-1/2 -translate-x-1/2 bg-secondary text-neutral px-8 py-3 rounded-full font-space text-space-p hover:bg-secondary/90 transition-colors">
        <Link href="/contact">Contact me</Link>
      </button>
    </section>
  );
};

export default HomeContainer;
