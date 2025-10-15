"use client"
import { useRef } from "react";
import { Manrope } from "next/font/google";
import { useMouseTilt } from "../hooks/useMouseTilt";
import { useSwipeable } from "react-swipeable";
import { resetSwipeButtons, animateSwipeButtons } from "../utils/swipeButtonsAnimations";
import styles from './NotchWrapper.module.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

interface NotchWrapperProps {
  children: React.ReactNode;
  goPrev: () => void;
  goNext: () => void;
}

const NotchWrapper = ({ children, goPrev, goNext }: NotchWrapperProps) => {
  const notchRef = useRef<HTMLDivElement>(null);
  const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handlers = useSwipeable({
    onSwipedLeft: () => goNext(),
    onSwipedRight: () => goPrev(),
    onSwiping: ({ deltaX, velocity }) => {
      // Cancelar timeout anterior
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
      
      // Animar botones y obtener delay sugerido
      const resetDelay = animateSwipeButtons(deltaX, velocity);
      
      // Programar reset
      resetTimeoutRef.current = setTimeout(resetSwipeButtons, resetDelay);
    },
    preventScrollOnSwipe: true,
    trackMouse: true,
    trackTouch: true,
    delta: 10,
    swipeDuration: 500,
    touchEventOptions: { passive: false },
  });
  
  // Solo aplicar efecto de mouse tilt en desktop (no en dispositivos touch)
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  
  useMouseTilt({
    targetRef: notchRef,
    intensity: isTouchDevice ? 0 : 0.3,
    maxRotation: isTouchDevice ? 0 : 5,
    speed: 0.8,
    perspective: 3000,
  });

  return (
    <div id="notch-wrapper" ref={notchRef} className={`${styles.notchContainer}`} >
      <div {...handlers} className={styles.swipeLayer} />
      <button id="notch-button-left" className={`${manrope.className} ${styles.notchButton} ${styles.notchLeft}`} onClick={() => goPrev()}> {"<"} </button>
      <button id="notch-button-right" className={`${manrope.className} ${styles.notchButton} ${styles.notchRight}`} onClick={() => goNext()}> {">"} </button>
      {children}
    </div>
  );
};

export default NotchWrapper;