"use client";
import styles from "./Menu.module.css";
import { useMenu } from "../context";
import LanguageSelector from "./LanguageSelector";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLenis } from "lenis/react";
import { FaBriefcase, FaGlobe, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

import CardWithShape from "@/app/components/CardWithShape";
import { Link, usePathname } from "@/i18n/navigation";
import { site } from "@/lib/site";
import { scrollToSection } from "@/lib/scroll";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { navSections } from "../navigation";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

const Menu = () => {
  const { isMenuOpen, closeMenu, buttonPosition } = useMenu();
  const tMenu = useTranslations("menu");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const lenis = useLenis();
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Circular reveal (unchanged choreography). Reduced motion jumps to the end state.
  useGSAP(
    () => {
      if (
        !buttonPosition ||
        !circleRef.current ||
        !contentRef.current ||
        !containerRef.current
      )
        return;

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

      let tl: gsap.core.Timeline;

      if (isMenuOpen) {
        gsap.set(containerRef.current, { opacity: 1 });

        tl = gsap.timeline();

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

        tl.fromTo(
          contentRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" },
          "-=0.3"
        );

        tl.fromTo(
          "#menu-cover-image",
          { height: 0, opacity: 0 },
          { height: "20vh", opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.2"
        );

        tl.fromTo(
          "#profile-image-content",
          { scale: 0, opacity: 1, rotation: -180 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.4)",
          },
          "-=0.2"
        );

        tl.fromTo(
          scrollContainerRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.6"
        );
      } else {
        tl = gsap.timeline({
          onComplete: () => {
            gsap.set(containerRef.current, { opacity: 0 });
          },
        });

        tl.to(scrollContainerRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: "power2.in",
        });

        tl.to(
          "#profile-image-content",
          { scale: 0, opacity: 0, rotation: 180, duration: 0.3, ease: "power2.in" },
          "-=0.1"
        );

        tl.to(
          "#menu-cover-image",
          { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" },
          "-=0.1"
        );

        tl.to(
          contentRef.current,
          { opacity: 0, duration: 0.3, ease: "power2.in" },
          "-=0.2"
        );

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

      if (prefersReducedMotion()) tl.progress(1);
    },
    { dependencies: [isMenuOpen, buttonPosition] }
  );

  // Letter reveal of the name and items once the panel is in place.
  useGSAP(
    () => {
      if (!isMenuOpen || !menuItemsRef.current || !nameRef.current) return;
      if (prefersReducedMotion()) return;

      const menuItems = menuItemsRef.current.querySelectorAll("li a");
      const delayAfterContent = 1.8;

      gsap.fromTo(
        nameRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: delayAfterContent, ease: "power2.out" }
      );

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

  // Modal behavior: lock scroll, make the page inert, trap focus, Escape closes,
  // and give focus back to the toggle on close.
  useEffect(() => {
    const main = document.getElementById("main");
    const toggle = document.getElementById("menu-toggle");

    if (!isMenuOpen) {
      lenis?.start();
      main?.removeAttribute("inert");
      const container = containerRef.current;
      if (container && container.contains(document.activeElement)) toggle?.focus();
      return;
    }

    lenis?.stop();
    main?.setAttribute("inert", "");

    const focusTimer = window.setTimeout(() => {
      menuItemsRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    }, 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        toggle?.focus();
        return;
      }
      if (event.key !== "Tab" || !containerRef.current) return;

      const focusables = [
        ...(toggle ? [toggle] : []),
        ...Array.from(containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)),
      ];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!focusables.includes(active as HTMLElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      main?.removeAttribute("inert");
    };
  }, [isMenuOpen, closeMenu, lenis]);

  const handleSectionClick = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (pathname !== "/") return; // Normal navigation to "/#id"; home scrolls on arrival.
    event.preventDefault();
    // Wait for the close timeline to release the scroll lock.
    window.setTimeout(() => scrollToSection(id, { updateHash: true }), 300);
  };

  return (
    <div
      ref={containerRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={tNav("menuLabel")}
      aria-hidden={!isMenuOpen}
      inert={!isMenuOpen}
      className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}
        fixed inset-0 z-50 pointer-events-none h-[100svh]
        ${isMenuOpen ? "pointer-events-auto" : ""}`}
      style={{ opacity: 0 }}
    >
      {/* Círculo que se expande */}
      <div
        ref={circleRef}
        aria-hidden="true"
        className="absolute rounded-full bg-secondary z-0"
        style={{ willChange: "width, height, left, top" }}
      />

      <div
        ref={contentRef}
        className="absolute inset-0 md:inset-y-0 md:right-0 md:left-auto md:w-1/3 md:max-w-md z-10 flex flex-col"
      >
        {/* Portada */}
        <div className="relative shrink-0">
          <CardWithShape
            id="menu-cover-image"
            className="h-[20vh] pointer-events-none w-full bg-gradient-to-br from-primary to-secondary"
          >
            <div className="w-full h-full" />
          </CardWithShape>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20">
            <div
              id="profile-image-content"
              className="rounded-full p-2 bg-background w-[120px] h-[120px]"
            >
              <Image
                src="/profile-two.png"
                alt={site.name}
                width={104}
                height={104}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="relative flex-1 overflow-y-auto overflow-x-hidden opacity-0 bg-secondary"
          data-lenis-prevent
          style={{ overscrollBehavior: "contain", WebkitOverflowScrolling: "touch" }}
        >
          <div className="h-16 w-full shrink-0" />

          <div className="px-8 pb-8 w-full relative">
            <div className="flex flex-col mb-3 gap-3">
              <div className="flex flex-row justify-between items-center mb-[0.5rem]">
                <span ref={nameRef} className="font-league text-3xl font-bold text-background">
                  {site.name}
                </span>
                <LanguageSelector />
              </div>

              <div className="flex items-center gap-[0.5rem]">
                <FaBriefcase aria-hidden="true" className="w-[15px] h-[15px] text-[#b5b5b5]" />
                <span className="font-space text-[13px]">{tMenu("role")}</span>
              </div>

              <div className="flex items-center gap-[0.5rem]">
                <FaGlobe aria-hidden="true" className="w-[15px] h-[15px] text-[#b5b5b5]" />
                <span className="font-space text-[13px]">{tMenu("location")}</span>
              </div>

              <div className="flex items-center gap-[0.5rem]">
                <FaLinkedinIn aria-hidden="true" className="w-[15px] h-[15px] text-[#b5b5b5]" />
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-space text-[13px] border-b border-neutral/40 leading-[1.4] hover:border-primary transition-colors"
                >
                  linkedin.com/in/aazarate
                </a>
              </div>
            </div>

            <nav aria-label={tNav("primary")} className="mt-8">
              <ul
                ref={menuItemsRef}
                className="flex flex-col gap-3 text-2xl font-space text-left border-b border-neutral/30 pb-8 mb-8"
              >
                {navSections.map((section) => (
                  <li key={section.id} className="overflow-hidden">
                    <Link
                      href={`/#${section.id}`}
                      onClick={handleSectionClick(section.id)}
                      className="hover:text-highlights transition-colors inline-block"
                    >
                      {tNav(section.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-3">
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-3xl bg-primary text-neutral py-2 px-4 flex flex-row items-center justify-center gap-2 hover:bg-primary/90 transition-colors font-space font-semibold focus-visible:outline-neutral"
              >
                <FaWhatsapp aria-hidden="true" className="w-5 h-5" />
                {tMenu("contactButton")}
              </a>
              <Link
                href="/cv"
                onClick={closeMenu}
                className="w-full rounded-3xl border border-neutral/40 text-neutral py-2 px-4 text-center hover:border-primary transition-colors font-space text-sm"
              >
                {tNav("cv")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
