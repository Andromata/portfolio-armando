import gsap from "gsap";

// Configuración de animación
export const ANIMATION_CONFIG = {
  width: { min: 30, max: 40 },
  height: { min: 42, max: 55 },
  borderRadius: { min: 28, max: 40 },
  cornerSize: { min: 7, max: 12 }, // Variable CSS --corner-size
  distance: { limit: 150 },
  velocity: { threshold: 0.5, multiplier: 2 },
  timing: { 
    baseDelay: 100, 
    maxExtraDelay: 300,
    fastDuration: 0.05,
    normalDuration: 0.1,
    resetDuration: 0.3
  }
};

// ============ FUNCIONES PRIVADAS ============

const calculateProgress = (deltaX: number, velocity: number) => {
  const { distance, velocity: velConfig } = ANIMATION_CONFIG;
  
  // Factor de distancia
  const clampedDistance = Math.max(-distance.limit, Math.min(distance.limit, deltaX));
  const distanceFactor = Math.abs(clampedDistance) / distance.limit;
  
  // Multiplicador de velocidad
  const absVelocity = Math.abs(velocity);
  const velocityMultiplier = absVelocity > velConfig.threshold 
    ? 1 + (absVelocity - velConfig.threshold) * velConfig.multiplier
    : 1;
  
  // Progress combinado
  const baseProgress = Math.max(distanceFactor, absVelocity * 0.3);
  return {
    progress: Math.min(1, baseProgress * velocityMultiplier),
    clampedDistance,
    velocityMultiplier
  };
};

const calculateResetDelay = (velocity: number) => {
  const { timing } = ANIMATION_CONFIG;
  const velocityDelay = Math.min(Math.abs(velocity) * 100, timing.maxExtraDelay);
  return timing.baseDelay + velocityDelay;
};

const calculateDimensions = (progress: number) => {
  const { width, height, borderRadius, cornerSize } = ANIMATION_CONFIG;
  return {
    width: width.min + (width.max - width.min) * progress,
    height: height.min + (height.max - height.min) * progress,
    borderRadius: borderRadius.min + (borderRadius.max - borderRadius.min) * progress,
    cornerSize: cornerSize.min + (cornerSize.max - cornerSize.min) * progress,
  };
};

const animateButton = (
  buttonId: string, 
  width: number,
  height: number,
  borderRadiusPattern: string,
  cornerSize: number,
  duration: number
) => {
  gsap.to(buttonId, {
    width: `${width}px`,
    height: `${height}px`,
    borderRadius: borderRadiusPattern,
    "--corner-size": `${cornerSize}px`, // Animar variable CSS
    duration,
    ease: "power2.out",
    overwrite: true
  });
};

// ============ FUNCIONES PÚBLICAS ============

/**
 * Resetea ambos botones a su tamaño original
 */
export const resetSwipeButtons = () => {
  const { width, height, borderRadius, cornerSize, timing } = ANIMATION_CONFIG;
  
  animateButton(
    "#notch-button-left",
    width.min,
    height.min,
    `0 ${borderRadius.min}px ${borderRadius.min}px 0`,
    cornerSize.min,
    timing.resetDuration
  );
  
  animateButton(
    "#notch-button-right",
    width.min,
    height.min,
    `${borderRadius.min}px 0 0 ${borderRadius.min}px`,
    cornerSize.min,
    timing.resetDuration
  );
};

/**
 * Anima los botones durante el swipe
 * @param deltaX - Desplazamiento horizontal del swipe
 * @param velocity - Velocidad del swipe
 * @returns Delay sugerido para el reset
 */
export const animateSwipeButtons = (deltaX: number, velocity: number) => {
  // Calcular progress y dimensiones
  const { progress, clampedDistance } = calculateProgress(deltaX, velocity);
  const activeDimensions = calculateDimensions(progress);
  const inactiveDimensions = calculateDimensions(0);
  
  // Duración de animación basada en velocidad
  const { timing } = ANIMATION_CONFIG;
  const animDuration = Math.abs(velocity) > 1.5 ? timing.fastDuration : timing.normalDuration;
  
  // Animar según dirección del swipe
  if (clampedDistance < 0) {
    // Swipe izquierda → botón derecho crece
    animateButton(
      "#notch-button-right",
      activeDimensions.width,
      activeDimensions.height,
      `${activeDimensions.borderRadius}px 0 0 ${activeDimensions.borderRadius}px`,
      activeDimensions.cornerSize,
      animDuration
    );
    animateButton(
      "#notch-button-left",
      inactiveDimensions.width,
      inactiveDimensions.height,
      `0 ${ANIMATION_CONFIG.borderRadius.min}px ${ANIMATION_CONFIG.borderRadius.min}px 0`,
      inactiveDimensions.cornerSize,
      animDuration
    );
  } else if (clampedDistance > 0) {
    // Swipe derecha → botón izquierdo crece
    animateButton(
      "#notch-button-left",
      activeDimensions.width,
      activeDimensions.height,
      `0 ${activeDimensions.borderRadius}px ${activeDimensions.borderRadius}px 0`,
      activeDimensions.cornerSize,
      animDuration
    );
    animateButton(
      "#notch-button-right",
      inactiveDimensions.width,
      inactiveDimensions.height,
      `${ANIMATION_CONFIG.borderRadius.min}px 0 0 ${ANIMATION_CONFIG.borderRadius.min}px`,
      inactiveDimensions.cornerSize,
      animDuration
    );
  }
  
  // Retornar el delay calculado para el reset
  return calculateResetDelay(velocity);
};