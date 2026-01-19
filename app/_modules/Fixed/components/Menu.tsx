"use client";
import styles from "./Menu.module.css";
import { useMenu } from "../context";
import LanguageSelector from "./LanguageSelector";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  FaBriefcase,
  FaGlobe,
  FaDownload,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa";

import ProfileTabs from "./ProfileTabs";
import CardWithShape from "@/app/components/CardWithShape";

const Menu = () => {
  const { isMenuOpen, closeMenu, buttonPosition } = useMenu();
  const tMenu = useTranslations("menu");
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (
        !buttonPosition ||
        !circleRef.current ||
        !contentRef.current ||
        !containerRef.current
      )
        return;

      // Calcular el tamaño necesario para cubrir toda la pantalla
      const maxDistance = Math.sqrt(
        Math.pow(
          Math.max(buttonPosition.x, window.innerWidth - buttonPosition.x),
          2
        ) +
        Math.pow(
          Math.max(buttonPosition.y, window.innerHeight - buttonPosition.y),
          2
        )
      );

      if (isMenuOpen) {
        // Hacer visible el contenedor inmediatamente
        gsap.set(containerRef.current, { opacity: 1 });

        // Animación de apertura
        const tl = gsap.timeline();

        // Animar el círculo desde el centro del botón
        tl.fromTo(
          circleRef.current,
          {
            width: 0,
            height: 0,
            left: buttonPosition.x,
            top: buttonPosition.y,
            xPercent: -50,
            yPercent: -50,
          },
          {
            width: maxDistance * 2,
            height: maxDistance * 2,
            duration: 0.8,
            ease: "power3.inOut",
          }
        );

        // Animar el contenido después de que el círculo empiece a expandirse
        tl.fromTo(
          contentRef.current,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.3"
        );

        // Animar el cover image (20% del viewport height)
        tl.fromTo(
          "#menu-cover-image",
          {
            height: 0,
            opacity: 0,
          },
          {
            height: "20vh",
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.2"
        );

        // Animar la imagen de perfil después con efecto explosivo
        tl.fromTo(
          "#profile-image-content",
          {
            scale: 0,
            opacity: 1,
            rotation: -180,
          },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.4)",
          },
          "-=0.2"
        );

        // Animar el contenido del menú después de que termine la portada
        tl.fromTo(
          scrollContainerRef.current,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.6" // Empieza mientras termina la animación de la foto de perfil
        );
      } else {
        // Animación de cierre (inversa)
        const tl = gsap.timeline({
          onComplete: () => {
            // Ocultar el contenedor solo después de que termine la animación
            gsap.set(containerRef.current, { opacity: 0 });
          },
        });

        // Animar el contenido del menú primero (desaparece antes que todo)
        tl.to(scrollContainerRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: "power2.in",
        });

        // Animar la imagen de perfil
        tl.to(
          "#profile-image-content",
          {
            scale: 0,
            opacity: 0,
            rotation: 180,
            duration: 0.3,
            ease: "power2.in",
          },
          "-=0.1"
        );

        // Animar el cover image
        tl.to(
          "#menu-cover-image",
          {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          "-=0.1"
        );

        // Animar el contenido
        tl.to(
          contentRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          "-=0.2"
        );

        // Animar el círculo de vuelta al botón
        tl.to(
          circleRef.current,
          {
            width: 0,
            height: 0,
            left: buttonPosition.x,
            top: buttonPosition.y,
            duration: 0.6,
            ease: "power3.inOut",
          },
          "-=0.2"
        );
      }
    },
    { dependencies: [isMenuOpen, buttonPosition] }
  );

  useGSAP(
    () => {
      if (!isMenuOpen || !menuItemsRef.current || !nameRef.current) return;

      const menuItems = menuItemsRef.current.querySelectorAll("li a, li button");

      // Delay para esperar a que aparezca el contenido (después de la animación de la portada)
      const delayAfterContent = 1.8; // Tiempo total hasta que aparece el contenido

      // Animar el nombre
      gsap.fromTo(
        nameRef.current,
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: delayAfterContent,
          ease: "power2.out",
        }
      );

      // Animar los items del menú
      menuItems.forEach((item, index) => {
        const splitText = new SplitText(item, {
          type: "chars,words",
          charsClass: "char",
          wordsClass: "word",
        });

        gsap.from(splitText.chars, {
          yPercent: 100,
          opacity: 0,
          duration: 0.5,
          stagger: 0.02,
          delay: delayAfterContent + 0.2 + index * 0.1,
          ease: "power2.out",
        });
      });
    },
    { dependencies: [isMenuOpen], revertOnUpdate: true }
  );

  // Controlar Lenis cuando el menú está abierto
  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      // Acceder a la instancia global de Lenis si existe
      const lenis = (window as any).lenis;

      if (lenis) {
        if (isMenuOpen) {
          lenis.stop();
        } else {
          lenis.start();
        }
      }
    },
    { dependencies: [isMenuOpen] }
  );

  return (
    <>
      {/* Menú con animación circular */}
      <div
        ref={containerRef}
        className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""} 
          fixed inset-0 z-50 pointer-events-none h-[100svh]
          ${isMenuOpen ? "pointer-events-auto" : ""}`}
        style={{ opacity: 0 }}
      >
        {/* Círculo que se expande - debe estar detrás del contenido */}
        <div
          ref={circleRef}
          className="absolute rounded-full bg-secondary z-0"
          style={{
            willChange: "width, height, left, top",
          }}
        />

        {/* Contenido del menú con z-index superior */}
        <div
          ref={contentRef}
          className="absolute inset-0 md:inset-y-0 md:right-0 md:left-auto md:w-1/3 md:max-w-md z-10 flex flex-col"
        >
          {/* Portada con altura responsive (20% del viewport) */}
          <div className="relative shrink-0">
            <CardWithShape
              id="menu-cover-image"
              className="h-[20vh] pointer-events-none w-full bg-gradient-to-br from-primary to-secondary"
            >
              <div className="w-full h-full" />
            </CardWithShape>
            {/* Imagen de perfil al pie de la portada */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20">
              <div
                id="profile-image-content"
                className="rounded-full p-2 bg-background w-[120px] h-[120px] shadow-lg"
              >
                <Image
                  src="/profile-two.png"
                  alt="Profile"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Contenedor de scroll que toma el resto del espacio */}
          <div
            ref={scrollContainerRef}
            className="relative flex-1 overflow-y-auto overflow-x-hidden opacity-0 bg-secondary"
            data-lenis-prevent
            style={{
              overscrollBehavior: "contain",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* Espacio para la foto de perfil que se superpone */}
            <div className="h-16 w-full shrink-0" />

            {/* Información y contenido */}
            <div className="px-8 pb-8 w-full relative">
              {/* Gradiente difuminado sticky que se mantiene en la parte superior al scrollear */}
              <div className="sticky top-0 left-0 right-0 h-16 bg-gradient-to-b from-secondary to-transparent z-10 pointer-events-none -mx-8 -mt-8 mb-4" />
              <div className="flex flex-col mb-3 gap-3">
                <div className="flex flex-row justify-between items-center mb-[0.5rem]">
                  <span
                    ref={nameRef}
                    className="text-league text-3xl font-bold text-background"
                  >
                    Angel Zarate
                  </span>
                  <LanguageSelector />
                </div>

                <div className="flex items-center gap-[0.5rem]">
                  <FaBriefcase className="w-[15px] h-[15px] text-[#b5b5b5]" />
                  <span className="text-space text-[12px]">
                    {tMenu("role")}
                  </span>
                </div>

                <div className="flex items-center gap-[0.5rem]">
                  <FaGlobe className="w-[15px] h-[15px] text-[#b5b5b5]" />
                  <span className="text-space text-[12px]">
                    {tMenu("location")}
                  </span>
                </div>

                <div className="flex items-center gap-[0.5rem]">
                  <FaLinkedinIn className="w-[15px] h-[15px] text-[#b5b5b5]" />
                  <Link
                    href="https://www.linkedin.com/in/aazarate/"
                    target="_blank"
                    className="text-space text-[12px] border-b border-space leading-[1.4] hover:border-primary transition-colors"
                  >
                    https://www.linkedin.com/in/aazarate
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-[0.5rem] my-[1rem] w-full">
                <button
                  className="w-full rounded-3xl bg-primary text-white py-2 px-4 flex flex-row items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                  onClick={async () => {
                    try {
                      const response = await fetch("/CV Armando Angel Zarate.pdf");
                      const blob = await response.blob();
                      const url = window.URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.href = url;
                      link.download = "CV Armando Angel Zarate.pdf";
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      window.URL.revokeObjectURL(url);
                    } catch (error) {
                      console.error("Error al descargar el CV:", error);
                      // Fallback: abrir en nueva pestaña si falla la descarga
                      window.open("/CV Armando Angel Zarate.pdf", "_blank");
                    }
                  }}
                >
                  <FaDownload className="w-5 h-5" />
                  <span className="text-space text-space-p-small font-semibold">
                    {tMenu("downloadButton")}
                  </span>
                </button>
                <button
                  className="w-full rounded-3xl border border-primary text-primary py-2 px-4 flex flex-row items-center justify-center gap-2 hover:bg-primary/10 transition-colors"
                  onClick={() => {
                    window.open("https://wa.me/393447158981", "_blank");
                  }}
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span className="text-space text-space-p-small font-semibold">
                    {tMenu("contactButton")}
                  </span>
                </button>
              </div>

              <ProfileTabs
                aboutText={tMenu("aboutText")}
                closeMenu={closeMenu}
                menuItemsRef={menuItemsRef}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Menu;
