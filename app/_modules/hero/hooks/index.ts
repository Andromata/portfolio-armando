import { RefObject, useState } from "react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";

interface Section {
  index: number;
  id: string;
  title: string;
  description: string;
  image?: string;
  video?: string;
  ref: RefObject<HTMLDivElement | null>;
}

interface UseHeroAnimationProps {
  sections: Section[];
}

export const useHeroAnimation = ({ sections }: UseHeroAnimationProps) => {
  const [currentHeroIndex, setCurrentHeroIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);

  const prevHeroElement = sections[currentHeroIndex - 1]?.ref.current || null;
  const currentHeroElement = sections[currentHeroIndex]?.ref.current || null;
  const nextHeroElement = sections[currentHeroIndex + 1]?.ref.current || null;

  const getSection = (string: 'PREV' | 'NEXT' | 'CURRENT') => {
    if (string === 'PREV') return sections[currentHeroIndex - 1];
    if (string === 'NEXT') return sections[currentHeroIndex + 1];
    return sections[currentHeroIndex];
  }

  const heroInit = ({ tl }: { tl: GSAPTimeline }) => {

    // Configurar el estado inicial del sectionsRef como una pill pequeña
    gsap.set("#notch-wrapper", {
      width: "150px",
      height: "60px",
      backgroundColor: "#F2D89F",
      borderRadius: "50px",
      scale: 1,
    });
  
    // Animación de palpitación (pulso)
    tl.to("#notch-wrapper", {
      scale: 1.05,
      duration: 0.5,
      ease: "power1.inOut",
      repeat: 3,
      yoyo: true,
    });
  
    tl.to("#notch-wrapper", {
      width: "100%",
      height: "100%",
      scale: 1,
      duration: 1.2,
      ease: "power4.inOut",
    });
  
    tl.to(sections[0].ref.current, {
      clipPath: "polygon(0 0, 100% 0%, 175% 100%, 0% 100%)",
      duration: 1.5,
      ease: "power4.inOut",
    });
  
    tl.set("#notch-wrapper", {
      backgroundColor: "transparent",
    });
  }

  const titleInit = ({ tl }: {  tl: GSAPTimeline }) => {
    gsap.set("#hero-title", { opacity: 0 });
  
    const splitTitle = SplitText.create("#hero-title", {
      type: "chars",
      mask: "chars",
    });
  
    gsap.set(splitTitle.chars, { y: "125%" });
  
    tl.set("#hero-title", { opacity: 1 });
  
    splitTitle.chars.forEach((char, index) => {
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
  };

  const descriptionInit = ({ tl }: { tl: GSAPTimeline }) => {
  
    tl.set("#hero-description", { opacity: 1 });
  
    const splitDescription = SplitText.create("#hero-description", { type: "chars,words,lines" });
  
    gsap.set(splitDescription.lines, {
      rotationX: -100,
      y: 100,
      transformOrigin: "50% 50% -160px",
      opacity: 0,
    });
  
    tl.to(splitDescription.lines, {
      rotationX: 0,
      y: 0,
      transformOrigin: "0% 50% 0px",
      opacity: 1,
      duration: 0.8,
      ease: "power3",
      stagger: 0.25
    });
  };

  const imageInit = ({ tl }: { tl: GSAPTimeline }) => {
    tl.to("#design-img", {
      scale: 1.2,
      duration: 7,
      rotate: 5,
      translate: "10px 10px",
      ease: "power4.inOut",
    }, "-=5.2");
  };

  const heroUnmountNext = () => {
    gsap.to(currentHeroElement, {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1,
      ease: "power4.inOut",
    });
  
    // Animar el texto actual hacia abajo y desaparecer
    gsap.to(["#hero-title", "#hero-description"], {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
    });
  
  };

  const heroMountNext = (cb?: () => void) => {
    // Timeline principal
    const tl = gsap.timeline({
      onComplete: cb,
    });
  
    // 🟩 Bloque 1: animación del fondo o "hero"
    tl.fromTo(
      nextHeroElement,
      {
        scale: 1.5,
        rotation: -10,
        x: -300,
        y: -450,
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power4.inOut",
      }
    );
  
    // 🟦 Bloque 2: se ejecuta cuando termina el anterior
    tl.add(() => {
      // TÍTULO
      gsap.set("#hero-title", {
        textContent: getSection('NEXT').title,
        y: -100,
        x: -10,
        scale: 1,
        rotation: 0,
      });
  
      const titleTl = gsap.timeline();
      titleTl.to("#hero-title", {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      });
  
      // DESCRIPCIÓN
      const descTl = gsap.timeline({
        delay: 0, // puedes ajustar si querés que entre un poco después del título
      });
  
      // salida del texto anterior
      descTl.to("#hero-description", {
        rotation: 10,
        x: 300,
        y: 450,
        scale: 1.5,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          gsap.set("#hero-description", {
            textContent: getSection('NEXT').description,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
          });
  
          const splitDescription = SplitText.create("#hero-description", {
            type: "lines",
          });
  
          gsap.set(splitDescription.lines, {
            rotationX: -100,
            y: 100,
            transformOrigin: "50% 50% -160px",
            opacity: 0,
          });
  
          gsap
            .timeline()
            .to(splitDescription.lines, {
              rotationX: 0,
              y: 0,
              transformOrigin: "0% 50% 0px",
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.25,
            });
        },
      });
  
      // Ejecutar título y descripción en paralelo
      gsap.timeline().add(titleTl, 0).add(descTl, 0);
    });
  };
  
  
  const heroUnmountPrev = () => {
    // Hero actual se va hacia el lado opuesto del next
    gsap.to(currentHeroElement!, {
      clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1,
      ease: "power4.inOut",
    });
  
    // Título y descripción se van hacia atrás
    gsap.to(["#hero-title", "#hero-description"], {
      y: -100,
      x: -10,
      scale: 1,
      rotation: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
    });
  };
  
  const heroMountPrev = ({cb}: {cb?: () => void}) => {
    // Timeline principal
    const tl = gsap.timeline({
      onComplete: cb,
    });
  
    tl.to(prevHeroElement!, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "power4.inOut",
    });
  
    // 🟦 Bloque 2: se ejecuta cuando termina el hero
    tl.add(() => {
      // TÍTULO
      gsap.set("#hero-title", {
        textContent: getSection('PREV').title,
        y: 100, // desde abajo
        x: 10,
        scale: 1,
        rotation: 0,
        opacity: 0,
      });
  
      const titleTl = gsap.timeline();
      titleTl.to("#hero-title", {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      });
  
      // DESCRIPCIÓN
      const descTl = gsap.timeline();
  
      descTl.to("#hero-description", {
        rotation: -10,
        x: -300,
        y: -450,
        scale: 1.5,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          gsap.set("#hero-description", {
            textContent: getSection('PREV').description,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
          });
  
          const splitDescription = SplitText.create("#hero-description", {
            type: "lines",
          });
  
          gsap.set(splitDescription.lines, {
            rotationX: -100,
            y: 100,
            transformOrigin: "50% 50% -160px",
            opacity: 0,
          });
  
          gsap
            .timeline()
            .to(splitDescription.lines, {
              rotationX: 0,
              y: 0,
              transformOrigin: "0% 50% 0px",
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.25,
            });
        },
      });
  
      // Ejecutar título y descripción en paralelo
      gsap.timeline().add(titleTl, 0).add(descTl, 0);
    });
  };
  
  const goNext = () => {
    if (isAnimating) return;
    if (currentHeroIndex === 2) return;

    if (!currentHeroElement || !nextHeroElement) return;

    setIsAnimating(true);

    heroUnmountNext();
    heroMountNext(() => {
      setCurrentHeroIndex(currentHeroIndex + 1);
      setIsAnimating(false);
    });
  };

  const goPrev = () => {
    if (isAnimating) return;
    if (!currentHeroElement || !prevHeroElement) return;
    setIsAnimating(true);

    heroUnmountPrev();

    heroMountPrev({ cb: () => {
        setCurrentHeroIndex(currentHeroIndex - 1);
        setIsAnimating(false);
      }
    });
  }

  return {
    setIsAnimating,
    isAnimating,
    heroInit,
    titleInit,
    descriptionInit,
    imageInit,
    goNext,
    goPrev,
    currentSection: sections[currentHeroIndex],
  };
};
