"use client";

import { useState, useEffect, Suspense } from "react";
import { Home } from "../_modules/home";
import { Profile } from "../_modules/profile";
import { WhatIDo } from "../_modules/whatIDo";
import { Introduction } from "../_modules/introduction";
import { TechStack } from "../_modules/techStack";
import { Credentials } from "../_modules/credentials";
import { Workflow } from "../_modules/workflow";
import { Contact } from "../_modules/contact";
import PageLoader from "../components/PageLoader";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar si la página ya está cargada
    if (document.readyState === "complete") {
      setIsLoading(false);
    } else {
      // Esperar al evento load del window
      const handleLoad = () => {
        // Pequeño delay para que las animaciones GSAP se inicialicen
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
      };

      window.addEventListener("load", handleLoad);

      // Fallback: si pasa mucho tiempo, mostrar de todas formas
      const fallbackTimer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);

      return () => {
        window.removeEventListener("load", handleLoad);
        clearTimeout(fallbackTimer);
      };
    }
  }, []);

  return (
    <>
      {/* Loader global */}
      <PageLoader isLoading={isLoading} />

      {/* Contenido principal */}
      <main
        id="main"
        className="min-h-screen w-full overflow-x-hidden bg-secondary"
      >
        <Home />
        <WhatIDo />
        <Profile />
        <Introduction />
        <TechStack />
        <Credentials />
        <Workflow />
        <Contact />
      </main>
    </>
  );
}
