"use client";

import gsap from "gsap";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Scrolls to a section by id and moves focus to it, so keyboard and screen
 * reader users land in the same place as sighted users.
 * Uses the GSAP ScrollTo plugin registered in GsapInitializer.
 */
export function scrollToSection(id: string, options: { updateHash?: boolean } = {}) {
  const target = document.getElementById(id);
  if (!target) return;

  if (options.updateHash && window.location.hash !== `#${id}`) {
    // pushState keeps browser back/forward working without triggering a jump.
    window.history.pushState(null, "", `#${id}`);
  }

  const focusTarget = () => {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };

  if (prefersReducedMotion()) {
    target.scrollIntoView({ block: "start" });
    focusTarget();
    return;
  }

  gsap.to(window, {
    duration: 1.2,
    scrollTo: { y: target, autoKill: true },
    ease: "power2.inOut",
    onComplete: focusTarget,
  });
}
