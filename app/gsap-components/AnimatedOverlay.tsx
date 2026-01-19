"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useInView } from "@/app/hooks/useInView";

interface AnimatedOverlayProps {
  /**
   * Color de fondo del overlay
   * @default "bg-secondary"
   */
  bgColor?: string;
  /**
   * Z-index del overlay
   * @default "z-10"
   */
  zIndex?: string;
  /**
   * Clases adicionales para el overlay
   */
  className?: string;
  /**
   * Threshold para detectar visibilidad (0-1)
   * @default 0.3
   */
  threshold?: number;
  /**
   * Si debe animarse solo una vez
   * @default false
   */
  triggerOnce?: boolean;
  /**
   * Ref del contenedor padre para detectar visibilidad
   * Si no se proporciona, se usa el propio elemento
   */
  containerRef?: React.RefObject<Element | null>;
}

const AnimatedOverlay = ({
  bgColor = "bg-secondary",
  zIndex = "z-10",
  className = "",
  threshold = 0.3,
  triggerOnce = false,
  containerRef,
}: AnimatedOverlayProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const internalContainerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  // Usar el ref proporcionado o el interno
  const viewRef = (containerRef as React.RefObject<Element | null>) || internalContainerRef;

  // Hook personalizado para detectar visibilidad
  const isInView = useInView(viewRef, {
    threshold,
    triggerOnce,
  });

  useGSAP(() => {
    if (!overlayRef.current || !isInView || (triggerOnce && hasAnimated.current)) return;

    hasAnimated.current = true;
    const tl = gsap.timeline();

    // Estado inicial: completamente oculto
    tl.set(overlayRef.current, {
      clipPath: "ellipse(100% 0% at 50% 110%)",
      opacity: 1,
    });

    // Animación: sube con curva convexa (⌣) hasta ocupar ~20% desde abajo
    tl.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      opacity: 1,
      duration: 1.5,
      ease: "power4.out",
    });

    const subtleMovements = gsap.timeline({ repeat: -1 });

    // Movimiento 1: Ligero desplazamiento horizontal y vertical
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      duration: 1,
      ease: "sine.inOut",
    });

    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(102% 5.5% at 52% 99.5%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 2: Desplazamiento hacia la izquierda y arriba
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(98% 7.8% at 48% 100.2%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 3: Vuelve al centro con ligera variación
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(100% 5% at 50% 100%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Movimiento 4: Desplazamiento hacia la derecha
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(101% 7.3% at 51.5% 99.8%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Vuelve al estado base
    subtleMovements.to(overlayRef.current, {
      clipPath: "ellipse(70% 5% at 50% 100%)",
      duration: 3,
      ease: "sine.inOut",
    });

    // Agregar la timeline de movimientos sutiles a la principal después del crecimiento
    tl.add(subtleMovements);
  }, [isInView, triggerOnce]);

  // Si no hay containerRef, el wrapper sirve como contenedor
  if (!containerRef) {
    return (
      <div ref={internalContainerRef} className="relative w-full h-full">
        <div
          ref={overlayRef}
          className={`absolute inset-0 ${bgColor} ${zIndex} opacity-0 ${className}`}
        />
      </div>
    );
  }

  // Si hay containerRef, solo devolvemos el overlay sin wrapper
  return (
    <div
      ref={overlayRef}
      className={`absolute inset-0 ${bgColor} ${zIndex} opacity-0 ${className}`}
    />
  );
};

export default AnimatedOverlay;

