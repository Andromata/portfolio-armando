"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef, useEffect } from "react";
import { IconType } from "react-icons";

export interface HoverTextRevealItem {
  icon: IconType | React.ComponentType<{ size?: number; color?: string; className?: string }>;
  iconColor: string;
  label: string;
}

interface HoverTextRevealProps {
  items: HoverTextRevealItem[];
  defaultText: string;
  iconSize?: number;
  iconHoverScale?: number;
  breakpoint?: number;
  animationDuration?: {
    icon?: number;
    text?: number;
  };
  staggerDelay?: number;
  containerClassName?: string;
  iconsContainerClassName?: string;
  textContainerClassName?: string;
  defaultTextClassName?: string;
  itemTextClassName?: string;
}

const DEFAULT_ICON_SIZE = 40;
const DEFAULT_ICON_HOVER_SCALE = 1.2;
const DEFAULT_BREAKPOINT = 900;
const DEFAULT_ANIMATION_DURATION = {
  icon: 0.5,
  text: 0.75,
};
const DEFAULT_STAGGER_DELAY = 0.025;

const HoverTextReveal = ({
  items,
  defaultText,
  iconSize = DEFAULT_ICON_SIZE,
  iconHoverScale = DEFAULT_ICON_HOVER_SCALE,
  breakpoint = DEFAULT_BREAKPOINT,
  animationDuration = DEFAULT_ANIMATION_DURATION,
  staggerDelay = DEFAULT_STAGGER_DELAY,
  containerClassName = "",
  iconsContainerClassName = "",
  textContainerClassName = "",
  defaultTextClassName = "",
  itemTextClassName = "",
}: HoverTextRevealProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const eventListenersRef = useRef<Array<{ element: Element; event: string; handler: () => void }>>([]);

  // Limpiar event listeners al desmontar
  useEffect(() => {
    return () => {
      eventListenersRef.current.forEach(({ element, event, handler }) => {
        element.removeEventListener(event, handler);
      });
      eventListenersRef.current = [];
    };
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Limpiar event listeners anteriores
    eventListenersRef.current.forEach(({ element, event, handler }) => {
      element.removeEventListener(event, handler);
    });
    eventListenersRef.current = [];

    const iconsContainer = containerRef.current.querySelector("[data-icons-container]");
    const iconElements = containerRef.current.querySelectorAll("[data-icon-item]");
    const textElements = containerRef.current.querySelectorAll("[data-text-item]");
    const textHeadings = containerRef.current.querySelectorAll("[data-text-item] h1");

    if (!textHeadings.length || !textElements.length) return;

    // Aplicar SplitText a todos los headings
    textHeadings.forEach((heading) => {
      // Verificar si ya tiene SplitText aplicado
      const existingLetters = heading.querySelectorAll(".letter");
      if (existingLetters.length > 0) {
        // Si ya tiene SplitText, restaurar el texto original
        const originalText = heading.textContent || "";
        // Limpiar el DOM modificado por SplitText
        heading.innerHTML = originalText;
      }

      // Aplicar SplitText
      const split = new SplitText(heading, { type: "chars" });
      split.chars.forEach((char) => {
        (char as HTMLElement).classList.add("letter");
      });
    });

    const defaultTextElement = textElements[0];
    const defaultLetters = defaultTextElement.querySelectorAll(".letter");
    gsap.set(defaultLetters, { y: "0%" });

    // Solo aplicar interacciones en desktop
    if (window.innerWidth >= breakpoint) {
      const { icon: iconDuration, text: textDuration } = animationDuration;

      // Configurar interacciones para cada icono
      iconElements.forEach((iconElement, index) => {
        const correspondingTextElement = textElements[index + 1];
        if (!correspondingTextElement) return;

        const letters = correspondingTextElement.querySelectorAll(".letter");

        const handleMouseEnter = () => {
          gsap.to(iconElement, {
            scale: iconHoverScale,
            duration: iconDuration,
            backgroundColor: "#A8DADC",
            ease: "power4.out",
          });

          gsap.to(letters, {
            y: "-100%",
            duration: textDuration,
            ease: "power4.out",
            stagger: {
              each: staggerDelay,
              from: "center",
            },
          });
        };

        const handleMouseLeave = () => {
          gsap.to(iconElement, {
            scale: 1,
            backgroundColor: "#E63946",
            duration: iconDuration,
            ease: "power4.out",
          });

          gsap.to(letters, {
            y: "0%",
            duration: textDuration,
            ease: "power4.out",
            stagger: {
              each: staggerDelay,
              from: "center",
            },
          });
        };

        iconElement.addEventListener("mouseenter", handleMouseEnter);
        iconElement.addEventListener("mouseleave", handleMouseLeave);

        eventListenersRef.current.push(
          { element: iconElement, event: "mouseenter", handler: handleMouseEnter },
          { element: iconElement, event: "mouseleave", handler: handleMouseLeave }
        );
      });

      // Configurar interacciones para el contenedor de iconos (texto por defecto)
      if (iconsContainer && defaultLetters.length > 0) {
        const handleContainerMouseEnter = () => {
          gsap.to(defaultLetters, {
            y: "-100%",
            duration: textDuration,
            ease: "power4.out",
            stagger: {
              each: staggerDelay,
              from: "center",
            },
          });
        };

        const handleContainerMouseLeave = () => {
          gsap.to(defaultLetters, {
            y: "0%",
            duration: textDuration,
            ease: "power4.out",
            stagger: {
              each: staggerDelay,
              from: "center",
            },
          });
        };

        iconsContainer.addEventListener("mouseenter", handleContainerMouseEnter);
        iconsContainer.addEventListener("mouseleave", handleContainerMouseLeave);

        eventListenersRef.current.push(
          { element: iconsContainer, event: "mouseenter", handler: handleContainerMouseEnter },
          { element: iconsContainer, event: "mouseleave", handler: handleContainerMouseLeave }
        );
      }
    }
  }, [items, defaultText, iconSize, iconHoverScale, breakpoint, animationDuration, staggerDelay]);

  const iconHoverSize = iconSize * iconHoverScale;

  return (
    <section
      ref={containerRef}
      className={`relative w-full h-full flex flex-col justify-center items-center gap-10 overflow-hidden flex-col-reverse ${containerClassName}`}
    >
      <div
        data-icons-container
        className={`w-max flex justify-center items-center gap-2 flex-wrap max-w-[90%] md:max-w-none ${iconsContainerClassName}`}
        style={{ minHeight: iconHoverSize }}
      >
        {items.map(({ icon: Icon, iconColor, label }) => (
          <div
            key={label}
            data-icon-item
            className="relative p-[10px] cursor-pointer will-change-transform bg-primary rounded-xl md:p-[10px]"
            style={{
              width: iconSize,
              height: iconSize,
              transformOrigin: "center center",
            }}
          >
            <Icon
              className="w-full h-full object-cover"
              size={iconSize}
              color={iconColor}
              aria-label={label}
              style={{ color: iconColor }}
            />
          </div>
        ))}
      </div>

      <div
        data-text-container
        className={`w-full [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] overflow-hidden ${textContainerClassName}`}
      >
        <div data-text-item className="relative" key={`default-${defaultText}`}>
          <h1
            className={`w-full text-center uppercase font-league text-[2rem] tracking-[-0.17em] leading-none text-primary select-none md:text-[5rem] md:tracking-normal ${defaultTextClassName}`}
          >
            {defaultText}
          </h1>
        </div>

        {items.map(({ label }) => (
          <div key={label} data-text-item className="relative">
            <h1
              className={`absolute w-full text-center uppercase font-league text-[2rem] tracking-[-0.17em] leading-none text-highlights select-none [transform:translateY(0%)] md:text-[5rem] md:tracking-normal ${itemTextClassName}`}
            >
              {label}
            </h1>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HoverTextReveal;
