"use client";

import { useState, useEffect, Suspense } from "react";
import { Hero } from "../_modules/1-hero";
import { Intro } from "../_modules/2-intro";
import { Profile } from "../_modules/3-profile";
import { About } from "../_modules/4-about";
import { Stack } from "../_modules/5-stack";
import { Goals } from "../_modules/6-goals";
import { Contact } from "../_modules/8-contact";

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
        className="min-h-screen w-full overflow-x-hidden bg-background"
      >
        <div className="bg-secondary">
          <Hero />
          <Intro />
        </div>
        <Profile />
        <About />
        <Stack />
        <Goals />
        {/* <Workflow /> */}
        <Contact />
      </main>
    </>
  );
}
