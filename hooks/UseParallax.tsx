"use client";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useParallax = ({
  triggerContainer,
  start,
  end,
  parallaxTarget,
  initialPosition,
  finalPosition,
}: {
  triggerContainer: string;
  start: string;
  end: string;
  parallaxTarget: string;
  initialPosition: Record<string, number>;
  finalPosition: Record<string, number>;
}) => {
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
    ScrollTrigger.create({
      trigger: triggerContainer,
      start: start,
      end: end,
      scrub: 1,
      animation: createDesignParallaxAnimation(parallaxTarget),
    });
  }, []);
};
