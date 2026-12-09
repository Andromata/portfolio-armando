"use client";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import { useResponsiveAnimationPosition } from "../hooks/useResponsiveText";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const Intro = () => {
  const t = useTranslations("intro");
  const { animationOne, animationTwo } = useResponsiveAnimationPosition();

  useGSAP(() => {
    if (!animationOne || !animationTwo) return;

    // Reduced motion: no pin or scroll-linked movement; lines rest in place.
    if (prefersReducedMotion()) {
      gsap.set(".serviceHeader", { x: "0%", y: "0%" });
      return;
    }

    // Limpiar ScrollTriggers anteriores si existen
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars.trigger === "#services-section") {
        trigger.kill();
      }
    });

    ScrollTrigger.create({
      trigger: "#services-section",
      start: animationOne?.start,
      end: animationOne?.end,
      scrub: 1,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".serviceHeader");
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` });
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` });
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` });
      },
    });

    ScrollTrigger.create({
      trigger: "#services-section",
      start: animationTwo?.start,
      end: `+=${window.innerHeight * 0.7}`,
      pin: true,
      scrub: 1,
      pinSpacing: true,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".serviceHeader");

        if (self.progress < 0.5) {
          const yProgress = self.progress / 0.5;
          gsap.set(headers[0], { y: `${yProgress * 100}%`, opacity: 1 });
          gsap.set(headers[1], { y: "0%", opacity: 1 });
          gsap.set(headers[2], {
            y: `${yProgress * -100}%`,
            opacity: 1,
            color: "#fff",
          });
        } else {
          gsap.set(headers[0], { y: "100%", opacity: 0 });
          gsap.set(headers[1], { y: "0%", opacity: 0 });

          const scaleProgress = (self.progress - 0.5) / 0.5;
          const minScale = window.innerWidth < 900 ? 0.4 : 0.2;
          const scale = 1 - scaleProgress * (1 - minScale);
          const yOrigin = -100;
          const moveDown = `${yOrigin + scaleProgress * 100}%`;

          // ← Aquí calculamos el color progresivo
          const r = Math.round(255 + scaleProgress * (168 - 255)); // 255 → 168 (A8)
          const g = Math.round(255 + scaleProgress * (218 - 255)); // 255 → 218 (DA)
          const b = Math.round(255 + scaleProgress * (220 - 255)); // 255 → 220 (DC)
          const progressiveColor = `rgb(${r}, ${g}, ${b})`;

          gsap.set(headers[2], {
            scale,
            y: moveDown,
            color: progressiveColor, // ¡Ahora cambia suavemente!
          });
        }
      },
    });
  }, [animationOne, animationTwo]);

  const Text = ({ className }: { className?: string }) => {
    return (
      <div
        className={`
      ${className || ""}
      relative
      w-full
      will-change-transform
      text-center 
      serviceHeader
       `}
      >
        <span className="text-league-h1 leading-[0.8]" data-original={t("text")}>
          {t("text")}
        </span>
      </div>
    );
  };

  return (
    <section
      id="services-section"
      aria-hidden="true"
      className="relative mt-10 sm:mt-0 w-full h-full flex flex-col justify-end bg-secondary"
    >
      <Text className="translate-x-[100%] text-white" />
      <Text className="translate-x-[-100%] z-2 text-primary" />
      <Text className="translate-x-[100%] text-white" />
    </section>
  );
};

export default Intro;
