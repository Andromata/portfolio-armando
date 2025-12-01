"use client";
import { useRef, useState, useEffect } from "react";
import { Manrope } from "next/font/google";
import { useMouseTilt } from "../hooks/useMouseTilt";
import { useSwipeable } from "react-swipeable";
import {
  resetSwipeButtons,
  animateSwipeButtons,
} from "../utils/swipeButtonsAnimations";
import styles from "./NotchWrapper.module.css";
import clsx from "clsx";
import CardWithShape from "@/app/components/CardWithShape";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

interface NotchWrapperProps {
  children: React.ReactNode;
  goPrev: () => void;
  goNext: () => void;
}

const NotchWrapper = ({ children, goPrev, goNext }: NotchWrapperProps) => {
  const notchRef = useRef<HTMLDivElement>(null);
  const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detectar si es mobile/tablet (< 900px)
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 900);
    };

    // Verificar al montar
    checkScreenSize();

    // Escuchar cambios de tamaño de ventana
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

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

  // Combinar refs para que ambos funcionen
  const combinedRef = (node: HTMLDivElement | null) => {
    notchRef.current = node;
    if (handlers.ref) {
      (handlers.ref as (node: HTMLDivElement | null) => void)(node);
    }
  };

  // Solo aplicar efecto de mouse tilt en desktop (no en dispositivos touch)
  const isTouchDevice =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  useMouseTilt({
    targetRef: notchRef,
    intensity: isTouchDevice ? 0 : 0.3,
    maxRotation: isTouchDevice ? 0 : 5,
    speed: 0.8,
    perspective: 3000,
  });

  // Destructurar el ref de los handlers para manejarlo por separado
  const { ref: swipeRef, ...swipeHandlers } = handlers;

  return (
    <CardWithShape
      id="notch-wrapper"
      ref={combinedRef}
      shouldClip={isMobile ? true : false}
      className={clsx(
        "relative m-0 w-full h-full bg-transparent opacity-0 overflow-hidden flex flex-col justify-start text-center",
        "md:m-[40px_auto]",
      )}
      {...swipeHandlers}
    >
      <button
        id="notch-button-left"
        className={`${manrope.className} ${styles.notchButton} ${styles.notchLeft}`}
        onClick={() => goPrev()}
      >
        {" "}
        {"<"}{" "}
      </button>
      <button
        id="notch-button-right"
        className={`${manrope.className} ${styles.notchButton} ${styles.notchRight}`}
        onClick={() => goNext()}
      >
        {" "}
        {">"}{" "}
      </button>
      {children}
     
    </CardWithShape>
  );
};

export default NotchWrapper;
