"use client";

import { useRef } from "react";
import { useMenu } from "../_context";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const MenuLinks = () => {
  const { closeMenu } = useMenu();
  
  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (!target) {
      console.warn(`No se encontró el elemento: ${id}`);
      return;
    }

    // Cerrar el menú primero
    closeMenu();

    // Esperar a que el menú se cierre antes de hacer scroll
    setTimeout(() => {
      // Primero intentar con ScrollSmoother si está disponible
      const scrollSmoother = (window as any).ScrollSmoother?.get();
      
      if (scrollSmoother) {
        scrollSmoother.scrollTo(target, true, "top 0px");
      } else {
        // Método alternativo: scroll directo al contenedor
        const smoothContent = document.querySelector("#smooth-content");
        const targetPosition = (target as HTMLElement).offsetTop - 80;
        
        if (smoothContent) {
          gsap.to(smoothContent, {
            scrollTop: targetPosition,
            duration: 1,
            ease: "power3.out",
          });
        } else {
          // Último fallback: scroll de ventana
          gsap.to(window, {
            scrollTo: {
              y: target,
              offsetY: 80,
            },
            duration: 1,
            ease: "power3.out",
          });
        }
      }
    }, 600); // Aumenté el delay para que el menú termine de cerrarse
  };

  return (
    <nav className="absolute top-30 right-15 flex flex-col gap-4 text-xl">
      <button onClick={() => scrollToSection("#inicio")} className="hover:text-indigo-500 text-5xl font-thin text-right">INICIO</button>
      <button onClick={() => scrollToSection("#introduccion")} className="hover:text-indigo-500 text-5xl font-thin text-right">INTRODUCCIÓN</button>
      <button onClick={() => scrollToSection("#experiencia")} className="hover:text-indigo-500 text-5xl font-thin text-right">EXPERIENCIA</button>
      <button onClick={() => scrollToSection("#proyectos")} className="hover:text-indigo-500 text-5xl font-thin text-right">PROYECTOS</button>
      <button onClick={() => scrollToSection("#contacto")} className="hover:text-indigo-500 text-5xl font-thin text-right">CONTACTO</button>
    </nav>
  );
};

export default MenuLinks;
