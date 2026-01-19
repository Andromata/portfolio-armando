import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WORKFLOW_ANIMATIONS = {
  HERO_TEXT: {
    START: {
      opacity: 0,
      rotationX: -90,
      transformOrigin: "center center",
      y: -150,
      display: "inline-block",
    },
    END: {
      rotationX: 0,
      y: 0,
      opacity: 1,
      duration: 0.2,
      ease: "back.out(1.2)",
      stagger: 0.08,
    },
  },
};

/**
 * Crea la timeline principal del workflow con:
 * - Pin del contenedor
 * - Scroll horizontal
 * - Animación del texto del hero
 *
 * @param containerId - ID del contenedor principal
 * @param textsContainer - Contenedor que se mueve horizontalmente
 * @param heroTitleElement - Elemento del título del hero
 * @param totalScrollX - Distancia total del scroll horizontal en píxeles
 * @param pathRef - Ref del path para animarlo durante el scroll horizontal
 */
export const createWorkflowTimeline = (
  containerId: string,
  textsContainer: HTMLElement | null,
  heroTitleElement: HTMLElement | null,
  totalScrollX: number,
  pathRef?: {
    current: { setProgress: (progress: number) => void } | null;
  } | null
) => {
  if (!textsContainer) {
    return gsap.timeline();
  }

  // Limpiar ScrollTriggers anteriores para evitar conflictos
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger.vars.trigger === containerId) {
      trigger.kill();
    }
  });

  // ============================================
  // 🎯 MOMENTO 1: COMIENZA A ENTRAR LA SECCIÓN Y SE PINNEA
  // ============================================
  // ⏰ CUANDO: El usuario hace scroll y el contenedor llega al top del viewport
  // 🔒 QUÉ PASA: El ScrollTrigger se activa y PINNEA (fija) el contenedor
  // 📏 SCROLL VERTICAL TOTAL: La timeline completa es 1.0, usamos 200vh para el scroll horizontal
  // IMPORTANTE: El end debe terminar exactamente cuando la timeline termina (1.0) para liberar el pin
  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: containerId,
      start: "top top", // ⏰ AQUÍ: Cuando el top del contenedor toca el top del viewport
      end: "+=200%", // 📏 SCROLL VERTICAL: 200vh para el scroll horizontal completo
      scrub: 1, // Vincula la animación al scroll vertical
      pin: true, // 🔒 PIN: El contenedor se fija aquí y permanece fijo durante el scroll horizontal
      pinSpacing: true, // Asegura que el pin se libere correctamente y continúe el scroll vertical
      markers: false, // Cambiar a true para ver los puntos de inicio/fin
      anticipatePin: 1, // Mejora la anticipación del pin
      invalidateOnRefresh: true, // Recalcula cuando hay cambios
    },
  });

  // Label de inicio (posición 0 en la timeline = 0vh de scroll)
  masterTl.add("start", 0);
  masterTl.add("heroEnd", 0.25); // ⏰ Cuando termina la animación del hero (25% del scroll vertical)
  masterTl.add("scrollStart", 0.25); // ⏰ Cuando comienza el scroll horizontal (25% del scroll vertical)

  // ============================================
  // 🎯 MOMENTO 2: COMIENZA Y TERMINA LA ANIMACIÓN DEL TEXTO DEL HERO
  // ============================================
  // ⏰ COMIENZA: Posición 0 (0vh de scroll, cuando se pinnea)
  // ⏰ TERMINA: Posición 0.25 (25vh de scroll vertical = 25% del scroll total)
  // 📊 DURACIÓN: Ocupa el 25% del scroll vertical total (0.0 - 0.25)
  // 📝 NOTA: Con scrub, la duration se mide en porcentaje del scroll vertical, no en segundos
  //         duration: 0.25 = ocupa 25% del scroll vertical (25vh de 100vh)
  if (heroTitleElement) {
    const heroTimeline = animateHeroTextElement(heroTitleElement);
    // IMPORTANTE: Sobrescribir la duración del objeto END para controlar cuánto scroll ocupa
    // La animación original tiene duration: 0.2, pero la ajustamos a 0.25 para que sea más visible
    heroTimeline.duration(0.25); // Ocupa 25vh de los 100vh de scroll vertical
    masterTl.add(heroTimeline, "start"); // Comienza en 0, termina en 0.25
  }

  // ============================================
  // 🎯 MOMENTO 3: COMIENZA EL SCROLL HORIZONTAL
  // ============================================
  // ⏰ COMIENZA: Posición 0.25 (25% del scroll vertical, DESPUÉS de que termine el hero)
  // ⏰ TERMINA: Posición 1.0 (100% del scroll vertical)
  // 📊 DURACIÓN: Ocupa el 75% restante del scroll vertical (0.25 - 1.0)
  // 📏 MOVIMIENTO HORIZONTAL: Se mueve totalScrollX píxeles hacia la izquierda
  masterTl.to(
    textsContainer,
    {
      x: -totalScrollX,
      duration: 0.75,
      ease: "none",
      onUpdate: () => {
        // Actualizar progreso del path basado en la posición del contenedor
        if (pathRef?.current) {
          const currentX = gsap.getProperty(textsContainer, "x") as number;
          const progress = Math.abs(currentX) / totalScrollX;
          // Clamp entre 0 y 1 para evitar glitches
          const clampedProgress = Math.max(0, Math.min(1, progress));
          pathRef.current.setProgress(clampedProgress);
        }
      },
      onComplete: () => {
        // Asegurar que el scroll horizontal termine exactamente en totalScrollX
        gsap.set(textsContainer, { x: -totalScrollX });
      },
    },
    "scrollStart"
  );

  return masterTl;
};

/**
 * Crea la animación del texto del hero
 *
 * Esta función divide el texto en palabras y las anima una por una
 * con un efecto 3D (rotación en X desde -90° hasta 0°)
 */
const animateHeroTextElement = (targetElement: HTMLElement) => {
  const tl = gsap.timeline();

  // Configurar el elemento padre (hacerlo visible)
  gsap.set(targetElement, {
    opacity: 1,
  });

  // Crear SplitText: divide el texto en palabras individuales
  let splitTextInstance: SplitText | null = null;
  try {
    splitTextInstance = new SplitText(targetElement, {
      type: "words", // Divide en palabras
      wordsClass: "word",
    });
    gsap.set(splitTextInstance.words, WORKFLOW_ANIMATIONS.HERO_TEXT.START);
    tl.to(splitTextInstance.words, WORKFLOW_ANIMATIONS.HERO_TEXT.END);
  } catch (error) {
    console.error("Error al crear SplitText:", error);
  }

  return tl;
};
