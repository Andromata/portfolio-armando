import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { Climate_Crisis } from "next/font/google";
import { SplitText } from "gsap/SplitText";

const climateCrisis = Climate_Crisis({
  subsets: ['latin'],
  weight: ['400'],
  fallback: ['Arial Black', 'Arial', 'sans-serif'],
  display: 'swap',
})


const ExampleTwo = () => {
  const tDesign = useTranslations('default.nav.design')
  const tDevelopment = useTranslations('default.nav.development')
  const tBranding = useTranslations('default.nav.branding')

  const sections = [
    {
      index: 0,
      id: 'design',
      title: tDesign('title'),
      description: tDesign('description'),
      image: '/design.jpg',
    },
    {
      index: 1,
      id: 'development',
      title: tDevelopment('title'),
      description: tDevelopment('description'),
      image: '/development.jpg',
    },
    {
      index: 2,
      id: 'branding',
      title: tBranding('title'),
      description: tBranding('description'),
      image: '/connect.jpg',
    },
  ];

  const [isAnimating, setIsAnimating] = useState(true);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const menuOverlayRefTwo = useRef<HTMLDivElement>(null);
  const menuContentRefTwo = useRef<HTMLDivElement>(null);
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  const refSections = {
    1: {
      overlay: menuOverlayRef,
      content: menuContentRef,
    },
    2: {
      overlay: menuOverlayRefTwo,
      content: menuContentRefTwo,
    },
  }

  useGSAP(() => {
    if (!sectionsRef.current || !titleRef.current) return;

    // Inicializar el título como oculto
    gsap.set(titleRef.current, { opacity: 0 });

    const split = SplitText.create(titleRef.current, {
      type: "chars",
      mask: "chars",
    });

    gsap.set(split.chars, { y: "125%" });

    const tl = gsap.timeline();

    // Animación de palpitación (pulso)
    tl.to(sectionsRef.current, {
      scale: 1.05,
      duration: 0.5,
      ease: "power1.inOut",
      repeat: 3,
      yoyo: true,
    });

    tl.to(containerRef.current, {
      clipPath: "polygon(0 0, 100% 0%, 175% 100%, 0% 100%)",
      duration: 1.5,
      ease: "power4.inOut",
    });

    // Primero anima el sectionsRef
    tl.to(sectionsRef.current, {
      width: "95%",
      height: "90svh",
      duration: 1.2,
      ease: "power4.inOut",
    });

    // Mostrar el título
    tl.set(titleRef.current, { opacity: 1 });

    // Luego anima el texto letra por letra sin superponerse
    split.chars.forEach((char, index) => {
      tl.to(
        char,
        {
          y: "0%",
          ease: "power2.out",
          duration: 0.3,
        },
        "-=0.2"
      );
    });

    setIsAnimating(false);

  }, []);

  useGSAP(() => {
    if (!sectionsRef.current || !titleRef.current) return;

    // Inicializar el título como oculto
    gsap.set(titleRef.current, { opacity: 0 });

    const split = SplitText.create(titleRef.current, {
      type: "chars",
      mask: "chars",
    });

    gsap.set(split.chars, { y: "125%" });

    const tl = gsap.timeline();
    // Mostrar el título
    tl.set(titleRef.current, { opacity: 1 });

    // Luego anima el texto letra por letra sin superponerse
    split.chars.forEach((char, index) => {
      tl.to(
        char,
        {
          y: "0%",
          ease: "power2.out",
          duration: 0.3,
        },
        "-=0.2"
      );
    });
  }, [currentSectionIndex]);

  const goNext = () => {
    if (isAnimating) return;
    if (currentSectionIndex === 2) return;

    setIsAnimating(true);
    const nextOverlayRef = refSections[currentSectionIndex + 1 as keyof typeof refSections].overlay;
    if (!nextOverlayRef) return;

    gsap.set(titleRef.current, { opacity: 0 });

    if (currentSectionIndex === 0) {

      gsap.to(containerRef.current, {
        rotation: 10,
        x: 300,
        y: 450,
        scale: 1.5,
        duration: 1,
        ease: "power4.inOut",
      });

      gsap.to(nextOverlayRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          setCurrentSectionIndex(currentSectionIndex + 1);
          setIsAnimating(false);
        },
      });

    } else {

      const currentOverlayRef = refSections[currentSectionIndex as keyof typeof refSections].overlay.current;

      if (!currentOverlayRef) return;

      gsap.to(currentOverlayRef, {
        rotation: 10,
        x: 300,
        y: 450,
        scale: 1.5,
        duration: 1,
        ease: "power4.inOut",
      });

      gsap.to(nextOverlayRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          setCurrentSectionIndex(currentSectionIndex + 1);
          setIsAnimating(false);
        },
      });

    }

  };

  const goPrev = () => {
    if (currentSectionIndex === 0) return;
    if (isAnimating) return;
    setIsAnimating(true);
    const prevSectionIndex = currentSectionIndex - 1;
    const currentOverlayRef = refSections[currentSectionIndex as keyof typeof refSections].overlay.current;

    if (!currentOverlayRef) return;
    if (prevSectionIndex === 0) {

      gsap.to(currentOverlayRef, {
        clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          setIsAnimating(false);
          setCurrentSectionIndex(currentSectionIndex - 1);
        },
      });

      gsap.to(containerRef.current, {
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power4.inOut",
      });
    } else {
      const prevOverlayRef = refSections[prevSectionIndex as keyof typeof refSections].overlay.current;
      if (!prevOverlayRef) return;

      gsap.to(prevOverlayRef, {
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power4.inOut",
      });

      gsap.to(currentOverlayRef, {
        clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          setIsAnimating(false);
          setCurrentSectionIndex(currentSectionIndex - 1);
        },
      });
    }
  }

  return (
    <div className="absolute top-0 w-full h-[100svh] flex justify-center items-center " ref={mainContainerRef}>

      <nav className="absolute bottom-0 center p-[2.5rem] flex justify-between items-center z-[5] gap-3">
        <button className="prev bg-gray-600 text-white p-3 rounded" onClick={() => goPrev()}> {"<"} </button>
        <button className="next bg-gray-600 text-white p-3 rounded" onClick={() => goNext()}> {">"} </button>
      </nav>


      <div className="relative w-[10%] h-[5svh] rounded-[100px] overflow-hidden bg-teal-300" ref={sectionsRef}>
        <h1 className={`absolute z-[10] opacity-0 top-[50px] left-[50px] text-[7rem] ${climateCrisis.className}`} ref={titleRef}>
          {sections[currentSectionIndex].title.toUpperCase()}
        </h1>

        <div
          className="absolute w-full h-full bg-transparent z-[2]"
          style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)" }}
          ref={menuOverlayRefTwo}
        >
          <div className="absolute top-0 left-0 w-full h-full">
            <img
              src={sections[2].image}
              alt="hero"
            />
          </div>
        </div>

        <div
          className="absolute w-full h-full bg-transparent z-[1] will-change-transform origin-top-right"
          style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)" }}
          ref={menuOverlayRef}
        >
          <div className="absolute top-0 left-0 w-full h-full">
            <img
              src={sections[1].image}
              alt="hero"
            />
          </div>
        </div>

        <div
          className="relative w-full h-full will-change-transform origin-top-right p-[2.5em] flex flex-col gap-7"
          ref={containerRef}
          style={{ clipPath: "polygon(0 0, 0% 0%, 0% 100%, 0% 100%)" }}
        >
          <div className="absolute top-0 left-0 w-full h-full">
            <img src={sections[0].image} alt="hero" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExampleTwo;