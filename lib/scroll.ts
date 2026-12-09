"use client";

import gsap from "gsap";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * True while a programmatic scroll (scrollToSection, Lab study selection) is
 * running. Scroll-driven sections read it to ignore the intervals they pass.
 */
export const scrollState = { programmatic: false };

/**
 * Scrolls to a section by id and moves focus to it, so keyboard and screen
 * reader users land in the same place as sighted users.
 * Uses the GSAP ScrollTo plugin registered in GsapInitializer.
 */
export function scrollToSection(id: string, options: { updateHash?: boolean; offset?: number } = {}) {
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
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - (options.offset ?? 0) });
    focusTarget();
    return;
  }

  scrollState.programmatic = true;
  gsap.to(window, {
    duration: 1.2,
    scrollTo: { y: target, offsetY: options.offset ?? 0, autoKill: true },
    ease: "power2.inOut",
    onComplete: () => {
      scrollState.programmatic = false;
      focusTarget();
    },
    onInterrupt: () => {
      scrollState.programmatic = false;
    },
  });
}
