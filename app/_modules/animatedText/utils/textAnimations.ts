import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 📐 Configuración de animaciones de texto
const ANIMATION_CONFIG = {
  // Animación simple (sin pin)
  CLIP_TEXT_SIMPLE: {
    TRIGGER: {
      start: "top 50%",
      end: "bottom 50%",
      scrub: 1,
    }
  },
  
  // Animación en dos fases con pin
  CLIP_TEXT_TWO_PHASE: {
    // Fase 1: Scroll normal hasta 50%
    PHASE_1: {
      start: "top 50%",
      end: "center 50%",
      scrub: 1,
    },
    // Fase 2: Pin y continuar pintando
    PHASE_2: {
      start: "center 50%",
      end: "+=100%",        // Duración adicional de scroll
      scrub: 1,
      pin: true,            // Fijar el elemento
    }
  }
} as const;

/**
 * Factory: Animación de clip reveal simple
 * El texto se revela gradualmente con scroll (sin pin)
 */
export const createClipRevealAnimation = (element: HTMLElement) => {
  element.setAttribute("data-text", element.textContent?.trim() || "");

  return ScrollTrigger.create({
    trigger: element,
    ...ANIMATION_CONFIG.CLIP_TEXT_SIMPLE.TRIGGER,
    onUpdate: (self) => {
      const clipValue = Math.max(0, 100 - self.progress * 100);
      element.style.setProperty("--clip-value", `${clipValue}%`);
    }
  });
};

/**
 * Factory: Animación de clip reveal en dos fases con pin
 * Fase 1: Scroll normal, pinta hasta la mitad (100% → 50%)
 * Fase 2: Pin + scroll, pinta el resto (50% → 0%)
 */
export const createClipRevealTwoPhaseAnimation = (element: HTMLElement) => {
  element.setAttribute("data-text", element.textContent?.trim() || "");

  // Timeline principal
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: "top 70",       
      end: "+=200%",          
      scrub: 1,
    }
  });

  // Fase 1: Pintar de 100% a 50% (primera mitad)
  tl.to(element, {
    duration: 0.5,  // Primera mitad del timeline
    ease: "none",
    onUpdate: function() {
      const progress = this.progress();
      const clipValue = 100 - (progress * 50); // 100 → 50
      element.style.setProperty("--clip-value", `${clipValue}%`);
    }
  });

  // Fase 2: Pintar de 50% a 0% (segunda mitad, con pin activo)
  tl.to(element, {
    duration: 0.5,  // Segunda mitad del timeline
    ease: "none",
    onUpdate: function() {
      const progress = this.progress();
      const clipValue = 50 - (progress * 50); // 50 → 0
      element.style.setProperty("--clip-value", `${clipValue}%`);
    }
  });

  return tl;
};