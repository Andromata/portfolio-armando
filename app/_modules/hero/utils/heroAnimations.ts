import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Section } from "./types";

const ANIMATION_CONFIG = {
  NOTCH: {
    INITIAL: { width: "150px", height: "60px", borderRadius: "50px", backgroundColor: "#584BFF", opacity: 1},
    PULSE: { scale: 1.05, duration: 0.5, repeat: 3, yoyo: true },
    EXPAND: { width: "100%", height: "100%", scale: 1, duration: 1.2 },
    BUTTON: {
      INITIAL: { width: "0", height: "0", opacity: 0 },
      EXPAND: { width: "30px", height: "42px", duration: 0.3, ease: "power4.inOut", opacity: 1 },
    }
  },
  HERO: {
    INITIAL: { clipPath: "polygon(0 0, 100% 0%, 100% 100%, 0% 100%)", opacity: 0 },
    REVEAL: { opacity: 1, duration: 1, ease: "power4.inOut" },
    DESIGN_PARALLAX: { y: 200, ease: "none" },
  },
  TEXT: {
    TITLE_CHAR: { y: "125%" },
    TITLE_ANIM: { y: "0%", ease: "power2.out", duration: 0.3 },
    DESCRIPTION_LINE: { rotationX: -100, y: 100, transformOrigin: "50% 50% -160px", opacity: 0 },
    DESCRIPTION_ANIM: { rotationX: 0, y: 0, transformOrigin: "0% 50% 0px", opacity: 1, duration: 0.8, stagger: 0.25 },
  },
  IMAGE: {
    SCALE: { scale: 1.2, duration: 5, rotate: 5, translate: "10px 10px", ease: "power4.inOut" },
  },
} as const;

const ANIMATION_CONFIG_MOBILE = {
  NOTCH: {
    INITIAL: { width: "100%", height: "0%", borderRadius: "0 0 50px 50px", backgroundColor: "#584BFF", opacity: 1 },
    PULSE: { scale: 1.05, duration: 0.5, repeat: 3, yoyo: true},
    EXPAND: { width: "100%", height: "100%", scale: 1, duration: 1, ease: "power4.inOut"},
    BUTTON: {
      INITIAL: { width: "0", height: "0", opacity: 0},
      EXPAND: { width: "30px", height: "42px", duration: 0.3, ease: "power4.inOut", opacity: 1},
    }
  },
}

export const createNotchAnimation = (target: string) => {
  const tl = gsap.timeline();
  tl.set(target, { 
    ...ANIMATION_CONFIG.NOTCH.INITIAL,
    force3D: true,
    willChange: "transform, width, height, opacity, background-color"
  });
  tl.to(target, ANIMATION_CONFIG.NOTCH.PULSE);
  tl.to(target, { 
    ...ANIMATION_CONFIG.NOTCH.EXPAND,
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });
  
  return tl;
};

export const createNotchAnimationMobile = (target: string) => {
  const tl = gsap.timeline();
  tl.set(target, { 
    ...ANIMATION_CONFIG_MOBILE.NOTCH.INITIAL,
    force3D: true,
    willChange: "transform, width, height, border-radius, background-color"
  });
  tl.to(target, ANIMATION_CONFIG_MOBILE.NOTCH.PULSE);
  tl.to(target, ANIMATION_CONFIG_MOBILE.NOTCH.EXPAND);
  tl.to(target, { 
    borderBottomLeftRadius: "50px",
    borderBottomRightRadius: "50px",
    duration: 0.2, 
    ease: "power4.inOut",
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });
  return tl;
};

export const createNotchButtonAnimation = (target: string | string[]) => {
  const tl = gsap.timeline();
  tl.set(target, { 
    ...ANIMATION_CONFIG.NOTCH.BUTTON.INITIAL,
    force3D: true,
    willChange: "width, height, opacity"
  });
  tl.to(target, {
    ...ANIMATION_CONFIG.NOTCH.BUTTON.EXPAND,
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });
  
  return tl;
};

export const createHeroRevealAnimation = (target: HTMLElement) => {
  const tl = gsap.timeline();
  tl.set(target, {
    ...ANIMATION_CONFIG.HERO.INITIAL,
    force3D: true,
    willChange: "transform, clip-path, opacity, background-color"
  });
  tl.to(target, ANIMATION_CONFIG.HERO.REVEAL);
  tl.set("#notch-wrapper", { 
    backgroundColor: "transparent",
    "--grain-opacity": 0.15,
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });  
  return tl;
};

export const createImageAnimation = (target: string) => {
  const tl = gsap.timeline();
  tl.to(target, {
    ...ANIMATION_CONFIG.IMAGE.SCALE,
    force3D: true,
    willChange: "transform",
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });
  return tl;
};

export const createTitleAnimation = (selector: string) => {
  return () => {
    const split = SplitText.create(selector, { type: "chars", mask: "chars" });
    gsap.set(selector, { opacity: 0, force3D: true, willChange: "transform, opacity" });
    gsap.set(split.chars, ANIMATION_CONFIG.TEXT.TITLE_CHAR);
    gsap.set(selector, { opacity: 1 });
    
    split.chars.forEach((char, index) => {
      gsap.to(char, {
         ...ANIMATION_CONFIG.TEXT.TITLE_ANIM,
         delay: index * 0.1,
         onComplete: () => {
          gsap.set(char, { clearProps: "willChange" });
         }
        });
    });
  };
};

export const createDescriptionAnimation = (selector: string) => {
  return () => {
    const split = SplitText.create(selector, { type: "lines" });
    
    gsap.set(selector, { opacity: 1, force3D: true, willChange: "transform, opacity" });
    gsap.set(split.lines, { ...ANIMATION_CONFIG.TEXT.DESCRIPTION_LINE, force3D: true, willChange: "transform, opacity" });
    gsap.to(split.lines, {
      ...ANIMATION_CONFIG.TEXT.DESCRIPTION_ANIM,
      onComplete: () => {
        gsap.set(split.lines, { clearProps: "willChange" });
      }
    });
  };
};

// Compositor principal
export const createHeroIntroTimeline = (sections: Section[]) => {
  const masterTl = gsap.timeline();
  if (window.innerWidth < 900) {
    masterTl.add(createNotchAnimationMobile("#notch-wrapper"));
  } else {
   // Fase 1: Animación de la pill
  masterTl.add(createNotchAnimation("#notch-wrapper"));
  }

  // Fase 2: Reveal del hero e imagen (casi simultáneas)
  masterTl.add("heroRevealStart");
  masterTl.add(createHeroRevealAnimation(sections[0].ref.current!), "heroRevealStart");
  masterTl.add(createImageAnimation("#design-img"), "heroRevealStart-=0.5");
  masterTl.add(createTitleAnimation("#hero-title"), "heroRevealStart+=0.5");
  masterTl.add(createDescriptionAnimation("#hero-description"), "heroRevealStart+=1");
  masterTl.add(createNotchButtonAnimation(["#notch-button-left", "#notch-button-right"]), "heroRevealStart+=2");

  return masterTl;
};

export const createDesignParallaxAnimation = (target: string) => {
  const tl = gsap.timeline();

  tl.fromTo(target, { 
    y: 0,
    force3D: true,
    willChange: "transform, y",
   }, {
    ...ANIMATION_CONFIG.HERO.DESIGN_PARALLAX,
    onComplete: () => {
      gsap.set(target, { clearProps: "willChange" });
    }
  });
  return tl;
};