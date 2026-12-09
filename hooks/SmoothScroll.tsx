"use client";

import { useMemo } from "react";
import { ReactLenis } from "lenis/react";
import GsapInitializer from "./GsapInitializer";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();

  // With reduced motion Lenis stays mounted (no remount of the tree) but
  // smoothing is turned off, so scrolling is native.
  const options = useMemo(
    () =>
      reducedMotion
        ? { smoothWheel: false, syncTouch: false }
        : {
            lerp: 0.1, // Factor de interpolación (más bajo = más suave)
            duration: 1.2,
            syncTouch: true,
            syncTouchLerp: 0.15,
            touchMultiplier: 1,
            // Sliders keep their native drag: Lenis never turns it into page scroll.
            prevent: (node: HTMLElement) => node instanceof HTMLInputElement && node.type === "range",
          },
    [reducedMotion]
  );

  return (
    <ReactLenis root options={options}>
      <GsapInitializer />
      {children}
    </ReactLenis>
  );
}
