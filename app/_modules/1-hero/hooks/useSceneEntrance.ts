"use client";

import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Staggered rise-in for `[data-enter]` elements inside `scope`, played once:
 * the first time the scene is active on mount (the scene the hero opens on).
 *
 * Content is never hidden again afterwards. Scene changes are carried by the
 * carousel rotation itself: the outgoing card must stay visible while it turns
 * away and the incoming one must already be composed while it turns in.
 * Scenes that start inactive are shown immediately (they are off-screen).
 */
export function useSceneEntrance(scope: RefObject<HTMLElement | null>, isActive: boolean) {
  const done = useRef(false);

  useGSAP(
    () => {
      if (done.current) return;
      const targets = gsap.utils.toArray<HTMLElement>("[data-enter]", scope.current);
      if (!targets.length) return;
      done.current = true;

      if (!isActive || prefersReducedMotion()) {
        gsap.set(targets, { y: 0, autoAlpha: 1 });
        return;
      }
      gsap.fromTo(
        targets,
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    },
    { scope, dependencies: [isActive] }
  );
}
