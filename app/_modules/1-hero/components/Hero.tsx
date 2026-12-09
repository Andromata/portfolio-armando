"use client";

import { useMemo, useRef, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { FaGithub, FaWhatsapp, FaBehance, FaLinkedinIn } from "react-icons/fa";

import { site } from "@/lib/site";
import { scrollToSection } from "@/lib/scroll";
import AnimatedOverlay from "@/app/gsap-components/AnimatedOverlay";
import HeroCarousel, { type CarouselScene, type HeroCarouselLabels } from "./HeroCarousel";
import FormScene from "./scenes/FormScene";
import MotionScene from "./scenes/MotionScene";
import SystemScene from "./scenes/SystemScene";

const socials = [
  { href: site.links.github, label: "GitHub", Icon: FaGithub },
  { href: site.links.behance, label: "Behance", Icon: FaBehance },
  { href: site.links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
];

/**
 * Hero: FORM / MOTION / SYSTEM on the circular carousel, framed by a
 * persistent identity (the page's single h1) and the primary CTA.
 */
const Hero = () => {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);

  const scenes = useMemo<CarouselScene[]>(
    () => [
      {
        id: "form",
        label: "FORM",
        render: ({ isActive }) => (
          <FormScene isActive={isActive} description={t("form.description")} artworkLabel={t("form.artworkLabel")} />
        ),
      },
      {
        id: "motion",
        label: "MOTION",
        render: ({ isActive }) => (
          <MotionScene isActive={isActive} title={t("motion.title")} description={t("motion.description")} />
        ),
      },
      {
        id: "system",
        label: "SYSTEM",
        render: ({ isActive }) => (
          <SystemScene
            isActive={isActive}
            tiers={t.raw("system.tiers") as [string, string, string]}
            tiersLabel={t("system.tiersLabel")}
            description={t("system.description")}
          />
        ),
      },
    ],
    [t]
  );

  const labels = useMemo<HeroCarouselLabels>(
    () => ({
      region: t("carousel.region"),
      prev: t("carousel.prev"),
      next: t("carousel.next"),
      index: t("carousel.index"),
      announce: (position, total, label) => t("carousel.announce", { position, total, label }),
    }),
    [t]
  );

  const exploreWork = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection("work", { updateHash: true });
  };

  return (
    <section
      id="home-container"
      ref={sectionRef}
      aria-labelledby="hero-identity"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-background"
    >
      {/* Secondary overlay rising from the bottom */}
      <AnimatedOverlay containerRef={sectionRef} bgColor="bg-secondary" zIndex="z-10" />

      <HeroCarousel scenes={scenes} labels={labels} />

      {/* Persistent identity */}
      <div className="absolute z-20 left-5 top-[76px] lg:top-auto lg:left-8 lg:bottom-[9%] text-secondary">
        <h1 id="hero-identity" className="flex flex-col">
          <span className="font-league font-bold uppercase leading-none tracking-[-0.02em] text-[1.25rem] lg:text-[1.75rem]">
            {site.name}
          </span>
          <span className="sr-only">, </span>
          <span className="font-space text-xs lg:text-sm tracking-[0.2em] uppercase text-secondary/70 mt-1">
            {site.role}
          </span>
        </h1>
        <ul className="hidden lg:flex flex-row gap-4 text-lg mt-4">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="block p-1 -m-1 hover:text-primary transition-colors">
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="absolute z-20 left-1/2 -translate-x-1/2 bottom-[9%] lg:left-auto lg:translate-x-0 lg:right-8 flex flex-col items-center lg:items-end gap-4 text-secondary">
        <div className="flex items-center gap-3">
          <a
            href="#work"
            onClick={exploreWork}
            className="min-w-fit bg-primary text-neutral px-7 py-3 rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap font-space text-sm flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {t("cta")} <span aria-hidden="true">↓</span>
          </a>
          <a
            href={site.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-fit bg-secondary px-5 py-3 rounded-full hover:bg-secondary/90 flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-sm"
          >
            <span className="sr-only sm:not-sr-only">{t("contactButton")}</span>
            <FaWhatsapp aria-hidden="true" />
          </a>
        </div>
        <ul className="flex lg:hidden flex-row gap-5 text-xl">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="block p-1 -m-1">
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
