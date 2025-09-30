// components/GsapInitializer.js
"use client";

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useLenis } from 'lenis/react'; // Hook para obtener la instancia de Lenis

// Registra plugins de GSAP
gsap.registerPlugin(ScrollTrigger, SplitText);

export default function GsapInitializer() {
  const lenis = useLenis(ScrollTrigger.update); // Hook para acceder a la instancia de Lenis

  return null; // Este componente solo gestiona la lógica, no renderiza UI
};

    