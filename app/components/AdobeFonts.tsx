"use client";

import { useEffect } from "react";

/**
 * Componente para cargar Adobe Fonts
 * Carga Space Grotesk Variable desde Adobe Fonts
 */
export default function AdobeFonts() {
  useEffect(() => {
    const kitId = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT_ID || "kre5swn";

    // Verificar si ya está cargado
    const existingLink = document.querySelector(
      `link[href*="typekit.net/${kitId}"]`
    );
    if (existingLink) return;

    // Crear y agregar el link de Adobe Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://use.typekit.net/${kitId}.css`;
    document.head.appendChild(link);
  }, []);

  return null;
}
