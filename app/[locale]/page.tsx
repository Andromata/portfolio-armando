"use client";

import { useState, useEffect } from "react";
import { Hero } from "../_modules/1-hero";
import { Intro } from "../_modules/2-intro";
import { Profile } from "../_modules/3-profile";
import { About } from "../_modules/4-about";
import { Stack } from "../_modules/5-stack";
import { Goals } from "../_modules/6-goals";
import { Contact } from "../_modules/8-contact";

import PageLoader from "../components/PageLoader";
import gsap from "gsap";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  // Scroll al hash cuando se navega desde otra página (ej: /cv) con URL tipo /#home-container
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const scrollToHash = () => {
      const el = document.getElementById(hash);
      if (el) {
        gsap.to(window, {
          duration: 1.5,
          scrollTo: { y: `#${hash}`, offsetY: hash === "profile-container" ? 500 : 0 },
          ease: "power2.inOut",
        });
      }
    };
    // Esperar a que el DOM esté listo (loader + secciones montadas)
    const timer = setTimeout(scrollToHash, isLoading ? 600 : 150);
    return () => clearTimeout(timer);
  }, [isLoading]);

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
