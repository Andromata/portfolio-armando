// components/GsapInitializer.js
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

// Registra plugins de GSAP
gsap.registerPlugin(
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  TextPlugin,
  MorphSVGPlugin,
  MotionPathPlugin
);

export default function GsapInitializer() {
  useLenis(ScrollTrigger.update); // Sincroniza ScrollTrigger con Lenis

  // Mobile URL-bar show/hide changes innerHeight; don't recompute every trigger for it.
  // Re-measure once web fonts have loaded, since text metrics change scroll geometry.
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return null; // Este componente solo gestiona la lógica, no renderiza UI
}
