"use client";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useRef } from "react";
import { prefersReducedMotion } from "./usePrefersReducedMotion";

export const useParallax = ({
  triggerContainer,
  start,
  end,
  parallaxTarget,
  initialPosition,
  finalPosition,
}: {
  triggerContainer: RefObject<HTMLDivElement | null>;
  start: string;
  end: string;
  parallaxTarget: string;
  initialPosition: Record<string, number>;
  finalPosition: Record<string, number>;
}) => {
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const createDesignParallaxAnimation = (target: string) => {
    const tl = gsap.timeline();

    tl.fromTo(
      target,
      {
        ...initialPosition,
      },
      {
        ...finalPosition,
        ease: "power4.inOut",
      }
    );
    return tl;
  };

  useGSAP(() => {
    if (!triggerContainer?.current) return;
    if (prefersReducedMotion()) return;

    // Limpiar solo el ScrollTrigger específico de esta instancia
    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.kill();
      scrollTriggerRef.current = null;
    }


    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: triggerContainer.current,
      start: start,
      end: end,
      scrub: 1,
      animation: createDesignParallaxAnimation(parallaxTarget),
      invalidateOnRefresh: true,
      refreshPriority: -1, // Refrescar después de otros ScrollTriggers
    });

    // Refrescar después de que otros ScrollTriggers (especialmente los con pin) se hayan establecido
    const refreshTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(refreshTimeout);
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
    };
  }, [triggerContainer, start, end, parallaxTarget]);
};
