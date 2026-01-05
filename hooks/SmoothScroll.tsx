"use client";

import { ReactLenis } from "lenis/react";
import GsapInitializer from "./GsapInitializer";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // Factor de interpolación (más bajo = más suave)
        duration: 1.2, // Duración de la animación de scroll al hacer clic en enlaces internos
        syncTouch: true, // Smooth scroll en dispositivos táctiles
        syncTouchLerp: 0.15, // Factor de interpolación para dispositivos táctiles (aumentado para más velocidad)
        touchMultiplier: 1, // Multiplicador de sensibilidad del scroll en touch (más alto = más sensible)
      }}
    >
      <GsapInitializer />
      {children}
    </ReactLenis>
  );
}
