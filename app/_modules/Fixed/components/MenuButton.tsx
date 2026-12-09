"use client";
import { useMenu } from "../context";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const MenuButton = () => {
  const { toggleMenu, isMenuOpen } = useMenu();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuIconRef = useRef<HTMLDivElement>(null);
  const closeIconRef = useRef<HTMLDivElement>(null);
  const tNav = useTranslations("nav");

  const handleClick = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      toggleMenu({ x, y });
    }
  };

  useGSAP(
    () => {
      // Reduced motion: icons swap instantly via the inline opacity below.
      if (prefersReducedMotion()) {
        gsap.set(menuIconRef.current, { scale: 1, rotation: 0, opacity: isMenuOpen ? 0 : 1 });
        gsap.set(closeIconRef.current, { scale: 1, rotation: 0, opacity: isMenuOpen ? 1 : 0 });
        return;
      }
      if (isMenuOpen) {
        // Animar salida del icono de menú y entrada del icono de cerrar
        gsap.to(menuIconRef.current, {
          scale: 0,
          rotation: -180,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
        gsap.fromTo(
          closeIconRef.current,
          {
            scale: 0,
            rotation: 180,
            opacity: 0,
          },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            delay: 0.2,
          }
        );
      } else {
        // Animar salida del icono de cerrar y entrada del icono de menú
        gsap.to(closeIconRef.current, {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
        gsap.fromTo(
          menuIconRef.current,
          {
            scale: 0,
            rotation: -180,
            opacity: 0,
          },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            delay: 0.2,
          }
        );
      }
    },
    { dependencies: [isMenuOpen] }
  );

  return (
    <button
      ref={buttonRef}
      id="menu-toggle"
      type="button"
      aria-label={isMenuOpen ? tNav("closeMenu") : tNav("openMenu")}
      aria-expanded={isMenuOpen}
      aria-controls="site-menu"
      className="p-3 bg-secondary rounded-full hover:bg-secondary/90 transition-colors relative z-[250]"
      onClick={handleClick}
    >
      {/* Contenedor para el icono de menú */}
      <div
        ref={menuIconRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: isMenuOpen ? 0 : 1 }}
      >
        <HiMenuAlt3 className="h-6 w-6" />
      </div>

      {/* Contenedor para el icono de cerrar */}
      <div
        ref={closeIconRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: isMenuOpen ? 1 : 0 }}
      >
        <IoClose className="h-6 w-6" />
      </div>

      {/* Espaciador invisible para mantener el tamaño del botón */}
      <div className="h-6 w-6 opacity-0" aria-hidden="true">
        <HiMenuAlt3 className="h-6 w-6" />
      </div>
    </button>
  );
};

export default MenuButton;
