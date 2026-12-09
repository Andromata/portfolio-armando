"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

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
  /** Clases adicionales para el overlay */
  className?: string;
  /**
   * Sección que contiene el overlay. Su scroll controla el aplanado.
   * Si no se proporciona, se usa un wrapper propio.
   */
  containerRef?: React.RefObject<Element | null>;
}

/** Ellipse state, in % of the overlay box. The visible "belly" is the cap above the bottom edge. */
interface Shape {
  rx: number;
  ry: number;
  cx: number;
  cy: number;
}

const HIDDEN: Shape = { rx: 100, ry: 0, cx: 50, cy: 110 };
const REST: Shape = { rx: 70, ry: 5, cx: 50, cy: 100 };
/** Idle drift keyframes (same values as the original loop). */
const DRIFT: (Shape & { duration: number })[] = [
  { rx: 102, ry: 5.5, cx: 52, cy: 99.5, duration: 3 },
  { rx: 98, ry: 7.8, cx: 48, cy: 100.2, duration: 3 },
  { rx: 100, ry: 5, cx: 50, cy: 100, duration: 3 },
  { rx: 101, ry: 7.3, cx: 51.5, cy: 99.8, duration: 3 },
  { rx: 70, ry: 5, cx: 50, cy: 100, duration: 3 },
];

/**
 * The dark "belly" rising from the bottom of a section.
 *
 * Two independent layers compose the final clip-path:
 * - shape: rise-in on load, then an idle drift loop (time-based);
 * - flatten: 0 → 1 scrubbed by scroll. It scales the belly's height down to a
 *   straight line as the section scrolls away, and back up when scrolling up.
 * Both write into plain objects; one render function builds the clip-path, so
 * they never fight over the same CSS property.
 */
const AnimatedOverlay = ({ bgColor = "bg-secondary", zIndex = "z-10", className = "", containerRef }: AnimatedOverlayProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const internalContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const overlay = overlayRef.current;
    // A parent's ref is attached after this child's layout effect runs, so on
    // first mount containerRef may still be empty: the overlay's own parent is
    // that same section.
    const container = containerRef
      ? (containerRef.current ?? overlay?.parentElement ?? null)
      : internalContainerRef.current;
    if (!overlay || !container) return;

    const reduced = prefersReducedMotion();
    const shape: Shape = { ...(reduced ? REST : HIDDEN) };
    const flatten = { v: 0 };

    const render = () => {
      const ry = shape.ry * (1 - flatten.v);
      overlay.style.clipPath = `ellipse(${shape.rx}% ${ry}% at ${shape.cx}% ${shape.cy}%)`;
    };
    gsap.set(overlay, { opacity: 1 });
    render();

    // Scroll: flat by the time the section's bottom edge is 20% from the top.
    gsap.to(flatten, {
      v: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom 20%",
        scrub: 0.4,
      },
    });

    if (reduced) return;

    // Rise in, then drift. The drift only runs while the section is on screen.
    const drift = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "sine.inOut", onUpdate: render } });
    DRIFT.forEach(({ duration, ...to }) => drift.to(shape, { ...to, duration }));

    let risen = false;
    gsap.to(shape, {
      ...REST,
      duration: 1.5,
      ease: "power4.out",
      onUpdate: render,
      onComplete: () => {
        risen = true;
        if (ScrollTrigger.isInViewport(container)) drift.play();
      },
    });

    ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        if (!self.isActive) drift.pause();
        else if (risen) drift.play();
      },
    });
  }, { dependencies: [containerRef] });

  const overlay = (
    <div ref={overlayRef} className={`absolute inset-0 pointer-events-none ${bgColor} ${zIndex} opacity-0 ${className}`} />
  );

  // Si no hay containerRef, el wrapper sirve como contenedor
  if (!containerRef) {
    return (
      <div ref={internalContainerRef} className="relative w-full h-full">
        {overlay}
      </div>
    );
  }
  return overlay;
};

export default AnimatedOverlay;
