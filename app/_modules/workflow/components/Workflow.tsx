"use client";
import { useRef, ReactNode, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { League_Spartan } from "next/font/google";
import WorkflowPath, { WorkflowPathRef } from "./WorkflowPath";
import { HandFist, MapPin, PencilRuler, Bubbles, Rocket } from "lucide-react";
import WorkflowPathV2 from "./WorkflowPathV2";
import { createWorkflowTimeline } from "../helpers/animations";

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

// Array de slides - fusión de diseño, desarrollo y liderazgo
const SLIDES: WorkflowSlide[] = [
  {
    type: "hero",
    title: "MY WORK FLOW",
  },
  {
    type: "content",
    icon: <MapPin className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "1° MEETING POINT",
    subtitle: "Brief, goals & technical requirements",
  },
  {
    type: "content",
    icon: <PencilRuler className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "VISUAL EXPLORATION & ARCHITECTURE",
    subtitle: "Design system thinking & component planning",
  },
  {
    type: "content",
    icon: <HandFist className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "INITIAL PROPOSAL",
    subtitle: "Interactive prototype & tech stack definition",
  },
  {
    type: "content",
    icon: <MapPin className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "2° MEETING POINT",
    subtitle: "Team feedback & sprint iterations",
  },
  {
    type: "content",
    icon: <Bubbles className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "RULE OF 3",
    subtitle: "Code review, performance & accessibility",
  },
  {
    type: "content",
    icon: <MapPin className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "ADD SOME MAGIC",
    subtitle: "Motion design, animations & UX polish",
  },
  {
    type: "content",
    icon: <Rocket className="w-6 h-6" color="#A8DADC" strokeWidth={2} />,
    title: "RELEASE",
    subtitle: "Deployment, monitoring & team celebration",
  },
];

const Workflow = () => {
  const [workflowTotalWidth, setWorkflowTotalWidth] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const textsContainerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<WorkflowPathRef>(null);
  const pathContainerRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const [numberOfSlides] = useState<number>(SLIDES.length);

  useGSAP(() => {
    if (!sectionRef.current || !textsContainerRef.current) return;

    // Calcular scroll horizontal
    // La primera slide (hero) es 100dvw, las del medio son 150dvw, la última es 100dvw
    const viewportWidth = window.innerWidth;

    // Ancho total del workflow: 100dvw + ((n-2) * 150dvw) + 100dvw
    // = 100dvw + (n-2)*150dvw + 100dvw
    // = 200dvw + (n-2)*150dvw
    const totalWidth =
      2 * viewportWidth + (numberOfSlides - 2) * 1.5 * viewportWidth;
    setWorkflowTotalWidth(totalWidth);

    // Scroll total = ancho total - viewport visible
    const totalScrollX = totalWidth - viewportWidth;

    console.log("=== WORKFLOW DEBUG ===");
    console.log("Viewport Width:", viewportWidth);
    console.log("Number of Slides:", numberOfSlides);
    console.log("Workflow Total Width:", workflowTotalWidth);
    console.log("Total Scroll X:", totalScrollX);

    // Crear la timeline con pin, scroll horizontal y animación del hero
    createWorkflowTimeline(
      "#workflow-section",
      textsContainerRef.current,
      heroTitleRef.current,
      totalScrollX,
      pathRef
    );

    // Con autoWidth=true, el path detecta automáticamente el ancho de su contenedor
    // No es necesario calcular ni ajustar manualmente pathWidth
  }, [numberOfSlides]);

  return (
    <section
      id="workflow-section"
      className="relative bg-secondary h-screen min-h-screen min-h-svh min-h-dvh w-full min-w-full overflow-hidden"
      ref={sectionRef}
    >
      {/* Contenedor de slides horizontales */}
      <div
        className="absolute inset-0 flex flex-row items-center z-[2]"
        ref={textsContainerRef}
      >
        {/* Slides */}
        {SLIDES.map((SLIDE, index) => {
          // Determinar el ancho del slide: primer slide = 100%, último slide = 100%, resto = 150%
          const isFirstSlide = index === 0;
          const isLastSlide = index === SLIDES.length - 1;
          const slideWidth =
            isFirstSlide || isLastSlide ? "w-[100dvw]" : "w-[150dvw]";

          return SLIDE.type === "hero" ? (
            <div
              key={index}
              className={`flex-shrink-0 ${slideWidth} h-full flex flex-col items-center justify-center text-white text-center p-3 relative z-[2] gap-4`}
              style={{ perspective: "1000px" }}
            >
              <h1
                ref={heroTitleRef}
                id="workflow-hero-title"
                className="font-league text-league-big p-3 opacity-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                {SLIDE.title}
              </h1>
            </div>
          ) : (
            <div
              key={index}
              className={`flex-shrink-0 ${slideWidth} h-full flex items-center justify-center relative z-[2]`}
            >
              {/* Contenedor interno limitado al ancho del viewport */}
              <div className="w-full max-w-[100dvw] flex flex-col items-center justify-center text-white text-center px-4 py-8 gap-4">
                <div className="flex items-center justify-center bg-highlight">
                  {SLIDE.icon}
                </div>
                <h2 className="font-league text-league-h2 leading-none text-center">
                  {SLIDE.title}
                </h2>
                <p className="font-space text-space-p text-center">
                  {SLIDE.subtitle}
                </p>
              </div>
            </div>
          );
        })}

        {/* SVG Path de fondo - se mueve con el scroll horizontal */}
        <div
          ref={pathContainerRef}
          className="absolute top-0 left-0 right-0 bottom-0 z-[1] pointer-events-none"
          style={{ height: "100%", width: `${workflowTotalWidth}px` }}
        >
          <WorkflowPath
            ref={pathRef}
            autoWidth={true}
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
      </div>
    </section>
  );
};

export default Workflow;
