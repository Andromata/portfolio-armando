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
  const lenis = useLenis(ScrollTrigger.update); // Hook para acceder a la instancia de Lenis

  return null; // Este componente solo gestiona la lógica, no renderiza UI
}
