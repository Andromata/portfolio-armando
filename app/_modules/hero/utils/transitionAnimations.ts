import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

// 📐 Configuración de animaciones de transición
const TRANSITION_CONFIG = {
  NEXT: {
    HERO_UNMOUNT: {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1,
      opacity: 0,
      ease: "power4.inOut",
    },
    HERO_MOUNT: {
      from: {
        scale: 1.8,
        rotation: 0,
        x: 0,
        y: 0,
      },
      to: {
        clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
        rotation: 0,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power4.inOut",
      }
    },
    TEXT_UNMOUNT: {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
    },
    TITLE_MOUNT: {
      from: { y: -100, x: -10, scale: 1, rotation: 0, opacity: 0 },
      to: { y: 0, x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    },
  },
  PREV: {
    HERO_UNMOUNT: {
      clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1,
      ease: "power4.inOut",
    },
    HERO_MOUNT: {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1,
      opacity: 1,
      ease: "power4.inOut",
    },
    TEXT_UNMOUNT: {
      y: -100,
      x: -10,
      scale: 1,
      rotation: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
    },
    TITLE_MOUNT: {
      from: { y: 100, x: 10, scale: 1, rotation: 0, opacity: 0 },
      to: { y: 0, x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    },
  },
  DESCRIPTION: {
    LINE_INITIAL: {
      rotationX: -100,
      y: 100,
      transformOrigin: "50% 50% -160px",
      opacity: 0,
    },
    LINE_ANIMATE: {
      rotationX: 0,
      y: 0,
      transformOrigin: "0% 50% 0px",
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.25,
    }
  }
} as const;

const TRANSITION_CONFIG_MOBILE = {
  NEXT: {
    HERO_UNMOUNT: {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1,
      opacity: 0,
      ease: "power4.inOut",
    },
  },
}

// 🎯 Compositor: Timeline completo de transición Next
export const createNextTransitionTimeline = (
  currentHero: HTMLElement,
  nextHero: HTMLElement,
  nextTitle: string,
  nextDescription: string,
  onComplete?: () => void
) => {
  const tl = gsap.timeline({ onComplete });

  if (window.innerWidth < 600) {
    gsap.to(currentHero, {
      ...TRANSITION_CONFIG_MOBILE.NEXT.HERO_UNMOUNT,
      force3D: true,
      willChange: "transform, opacity",
      onComplete: () => {
        gsap.set(currentHero, { clearProps: "willChange" });
      }
    });
  } else {
    // Fase 1: Salida de elementos actuales (paralelo)
    gsap.to(currentHero, {
      ...TRANSITION_CONFIG.NEXT.HERO_UNMOUNT,
      force3D: true,
      willChange: "transform, opacity",
      onComplete: () => {
        gsap.set(currentHero, { clearProps: "willChange" });
      }
    });
  }
  gsap.to(["#hero-title", "#hero-description"], {
    ...TRANSITION_CONFIG.NEXT.TEXT_UNMOUNT,
    force3D: true,
    willChange: "transform, opacity",
    onComplete: () => {
      gsap.set(["#hero-title", "#hero-description"], { clearProps: "willChange" });
    }
  });


  // Fase 2: Entrada del nuevo hero
  tl.fromTo(
    nextHero,
    { ...TRANSITION_CONFIG.NEXT.HERO_MOUNT.from, force3D: true, willChange: "transform, opacity" },
    { 
      ...TRANSITION_CONFIG.NEXT.HERO_MOUNT.to,
      onComplete: () => {
        gsap.set(nextHero, { clearProps: "willChange" });
      },
    },
    "-=0.3"
  );

  // Fase 3: Entrada de textos (después del hero)
  tl.add(() => {
    // TÍTULO
    gsap.set("#hero-title", {
      textContent: nextTitle,
      ...TRANSITION_CONFIG.NEXT.TITLE_MOUNT.from,
      force3D: true,
      willChange: "transform, opacity",
    });

    const titleTl = gsap.timeline();
  
    titleTl.to("#hero-title", {
      ...TRANSITION_CONFIG.NEXT.TITLE_MOUNT.to,
      onComplete: () => {
        gsap.set("#hero-title", { clearProps: "willChange" });
      }
    });

    // DESCRIPCIÓN
    const descTl = gsap.timeline();

    descTl.to("#hero-description", {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
      force3D: true,
      willChange: "transform, opacity",
      onComplete: () => {
        gsap.set("#hero-description", {
          textContent: nextDescription,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          onComplete: () => {
            gsap.set("#hero-description", { clearProps: "willChange" });
          }
        });

        const split = SplitText.create("#hero-description", { type: "lines", force3D: true, willChange: "transform, opacity" });
        gsap.set(split.lines, { ...TRANSITION_CONFIG.DESCRIPTION.LINE_INITIAL, force3D: true, willChange: "transform, opacity" });
        gsap.to(split.lines, {
          ...TRANSITION_CONFIG.DESCRIPTION.LINE_ANIMATE,
          onComplete: () => {
            gsap.set(split.lines, { clearProps: "willChange" });
          }
        });
      },
    });

    // Ejecutar título y descripción en paralelo
    gsap.timeline().add(titleTl, 0).add(descTl, 0);
  });

  return tl;
};

// 🎯 Compositor: Timeline completo de transición Prev
export const createPrevTransitionTimeline = (
  currentHero: HTMLElement,
  prevHero: HTMLElement,
  prevTitle: string,
  prevDescription: string,
  onComplete?: () => void
) => {
  const tl = gsap.timeline({ onComplete });

  // Fase 1: Salida de elementos actuales (paralelo)
  gsap.to(currentHero, TRANSITION_CONFIG.PREV.HERO_UNMOUNT);
  gsap.to(["#hero-title", "#hero-description"], TRANSITION_CONFIG.PREV.TEXT_UNMOUNT);

  // Fase 2: Entrada del hero anterior
  tl.to(prevHero, TRANSITION_CONFIG.PREV.HERO_MOUNT);

  // Fase 3: Entrada de textos (después del hero)
  tl.add(() => {
    // TÍTULO
    gsap.set("#hero-title", {
      textContent: prevTitle,
      ...TRANSITION_CONFIG.PREV.TITLE_MOUNT.from
    });

    const titleTl = gsap.timeline();
    titleTl.to("#hero-title", TRANSITION_CONFIG.PREV.TITLE_MOUNT.to);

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
          textContent: prevDescription,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
        });

        const split = SplitText.create("#hero-description", { type: "lines" });
        gsap.set(split.lines, TRANSITION_CONFIG.DESCRIPTION.LINE_INITIAL);
        gsap.to(split.lines, TRANSITION_CONFIG.DESCRIPTION.LINE_ANIMATE);
      },
    });

    // Ejecutar título y descripción en paralelo
    gsap.timeline().add(titleTl, 0).add(descTl, 0);
  });

  return tl;
};

