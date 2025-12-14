"use client";
import { useRef, ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { League_Spartan } from "next/font/google";
import WorkflowPath, { WorkflowPathRef } from "./WorkflowPath";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-league-spartan",
  display: "swap",
});

// Tipo para el primer slide (título grande)
interface HeroSlide {
  type: "hero";
  title: string;
}

// Tipo para los slides con icono, título y subtítulo
interface ContentSlide {
  type: "content";
  icon: ReactNode;
  title: string;
  subtitle: string;
}

type WorkflowSlide = HeroSlide | ContentSlide;

const Workflow = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blackFillRef = useRef<HTMLDivElement>(null);
  const textsContainerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<WorkflowPathRef>(null);

  // Array de slides - el primero es el título, los demás tienen icono/title/subtitle
  const slides: WorkflowSlide[] = [
    {
      type: "hero",
      title: "MY WORK FLOW",
    },
    {
      type: "content",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "Research",
      subtitle: "Understanding the problem and gathering insights",
    },
    {
      type: "content",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Design",
      subtitle: "Creating visual solutions and prototypes",
    },
    {
      type: "content",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      title: "Develop",
      subtitle: "Building robust and scalable solutions",
    },
    {
      type: "content",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      title: "Deliver",
      subtitle: "Launching and iterating based on feedback",
    },
  ];

  const numberOfSlides = slides.length;

  useGSAP(() => {
    if (
      !sectionRef.current ||
      !blackFillRef.current ||
      !textsContainerRef.current ||
      !pathRef.current
    )
      return;

    gsap.registerPlugin(ScrollTrigger);

    // Estado inicial
    gsap.set(blackFillRef.current, {
      clipPath: "ellipse(0% 100% at 100% 50%)",
    });

    gsap.set(textsContainerRef.current, {
      opacity: 0,
    });

    // Estado inicial del path
    pathRef.current.setProgress(0);

    // Calcular scroll horizontal
    const viewportWidth = window.innerWidth;
    const totalScrollX = (numberOfSlides - 1) * viewportWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=500%", // Scroll largo = más lento
        scrub: 1, // Suavizado
        pin: true,
        markers: false,
      },
    });

    // Mostrar textos
    tl.to(
      textsContainerRef.current,
      {
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Fase 1: Semicírculo se forma
    tl.to(blackFillRef.current, {
      clipPath: "ellipse(50% 100% at 100% 50%)",
      duration: 1,
      ease: "none",
    });

    // Fase 2: Llena toda la pantalla
    tl.to(blackFillRef.current, {
      clipPath: "ellipse(150% 100% at 100% 50%)",
      duration: 1,
      ease: "none",
    });

    // Objeto proxy para animar el progreso del path
    const progressProxy = { value: 0 };

    // Scroll horizontal + dibujar path
    tl.to(
      textsContainerRef.current,
      {
        x: -totalScrollX,
        duration: 3,
        ease: "none",
      },
      "horizontalScroll"
    );

    tl.to(
      progressProxy,
      {
        value: 1,
        duration: 3,
        ease: "none",
        onUpdate: () => {
          pathRef.current?.setProgress(progressProxy.value);
        },
      },
      "horizontalScroll"
    );
  }, [numberOfSlides]);

  return (
    <section
      id="workflow-section"
      className="relative overflow-hidden bg-background h-screen min-h-screen min-h-svh min-h-dvh w-full min-w-full"
      ref={sectionRef}
    >
      {/* Capa negra que se expande */}
      <div
        className="absolute inset-0 bg-black clip-path-ellipse-100-50-100-50 z-[1]"
        ref={blackFillRef}
      ></div>

      {/* Contenedor de slides horizontales */}
      <div
        className="absolute inset-0 flex flex-row items-center z-[2] opacity-0"
        ref={textsContainerRef}
      >
        {/* Slides */}
        {slides.map((slide, index) =>
          slide.type === "hero" ? (
            <div
              key={index}
              className="flex-shrink-0 w-full h-full flex flex-col items-center justify-center text-white text-center px-4 py-8 relative z-[1] gap-4"
            >
              <h1
                className={`${leagueSpartan.className} text-2xl font-bold leading-none max-w-90% word-spacing-100vw`}
              >
                {slide.title}
              </h1>
            </div>
          ) : (
            <div
              key={index}
              className="flex-shrink-0 w-full h-full flex flex-col items-center justify-center text-white text-center px-4 py-8 relative z-[1] gap-4"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                {slide.icon}
              </div>
              <h2 className="text-2xl font-bold leading-none">{slide.title}</h2>
              <p className="text-sm opacity-80 max-w-60% line-clamp-2">
                {slide.subtitle}
              </p>
            </div>
          )
        )}

        {/* SVG Path de fondo con gradiente dinámico y radio variable */}
        <WorkflowPath
          ref={pathRef}
          gradientColors={[
            "#E63946",
            "#1D060A",
            "#E63946",
            "#1D060A",
            "#E63946",
            "#E63946",
          ]}
          strokeWidth={170}
          dynamicRadius={true}
          radiusMin={25}
          radiusMax={100}
          radiusStart={40}
          radiusEnd={60}
          radiusControlPoints={8}
          density={0.15}
        />
      </div>
    </section>
  );
};

export default Workflow;
