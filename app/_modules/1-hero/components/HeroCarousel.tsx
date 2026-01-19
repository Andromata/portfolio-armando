"use client";

// React
import {
  useEffect,
  useRef,
  useCallback,
  useState,
  ReactNode,
  Children,
  cloneElement,
  isValidElement,
} from "react";

// GSAP
import gsap from "gsap";

// Librerías externas
import { useSwipeable } from "react-swipeable";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// Hooks
import { useInView } from "@/app/hooks/useInView";

/* =========================================================
   Types
========================================================= */

export interface HeroCarouselProps {
  children: ReactNode[];
  radius?: number;
  animationDuration?: number; // ms
  onActiveChange?: (index: number) => void;
  initialIndex?: number;
}

export interface CarouselCardProps {
  isActive: boolean;
  index: number;
}

/* =========================================================
   Component
========================================================= */

const HeroCarousel = ({
  children,
  radius = 600,
  animationDuration = 400,
  onActiveChange,
  initialIndex = 0,
}: HeroCarouselProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const carouselWrapperRef = useRef<HTMLDivElement | null>(null);

  /**
   * GSAP necesita un objeto para animar propiedades
   */
  const thetaRef = useRef({
    current:
      -Math.PI / 2 -
      initialIndex * ((2 * Math.PI) / Children.count(children)),
  });

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isReady, setIsReady] = useState(false);
  const hasInitialized = useRef(false);

  const total = Children.count(children);
  const step = (2 * Math.PI) / total;
  const R = radius;

  /* =========================================================
     Visibility
  ========================================================= */

  const isInView = useInView(carouselWrapperRef, {
    threshold: 0.3,
    triggerOnce: false,
  });

  /* =========================================================
     Render function (NO GSAP acá)
  ========================================================= */

  const render = useCallback(
    (angle: number) => {
      if (!containerRef.current) return;

      const cards =
        containerRef.current.querySelectorAll<HTMLElement>(
          ".carousel-card"
        );

      if (!cards.length) return;

      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.5 + R;

      cards.forEach((card, i) => {
        const ang = angle + i * step;
        const x = cx + R * Math.cos(ang);
        const y = cy + R * Math.sin(ang);

        card.style.transform = `
          translate(${x - card.offsetWidth / 2}px, ${y - card.offsetHeight / 2
          }px)
          rotate(${ang + Math.PI / 2}rad)
        `;
      });
    },
    [step, R]
  );

  /* =========================================================
     Animation with GSAP
  ========================================================= */

  const animateTo = useCallback(
    (targetTheta: number, newActiveIndex: number) => {
      if (!isInView) return;

      gsap.to(thetaRef.current, {
        current: targetTheta,
        duration: animationDuration / 1000,
        ease: "power2.inOut",
        overwrite: true,
        onUpdate: () => {
          render(thetaRef.current.current);
        },
        onComplete: () => {
          setActiveIndex(newActiveIndex);
          onActiveChange?.(newActiveIndex);
        },
      });
    },
    [render, animationDuration, onActiveChange, isInView]
  );

  /* =========================================================
     Controls
  ========================================================= */

  const handleNext = useCallback(() => {
    const newIndex = (activeIndex + 1) % total;
    animateTo(thetaRef.current.current - step, newIndex);
  }, [animateTo, step, activeIndex, total]);

  const handlePrev = useCallback(() => {
    const newIndex = (activeIndex - 1 + total) % total;
    animateTo(thetaRef.current.current + step, newIndex);
  }, [animateTo, step, activeIndex, total]);

  /* =========================================================
     Initial render + resize
  ========================================================= */

  useEffect(() => {
    if (!isInView) return;

    if (!hasInitialized.current) {
      render(thetaRef.current.current);
      setIsReady(true);
      hasInitialized.current = true;
    }

    const handleResize = () => {
      render(thetaRef.current.current);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.killTweensOf(thetaRef.current);
    };
  }, [render, isInView]);

  /* =========================================================
     Swipe
  ========================================================= */

  const handlers = useSwipeable({
    onSwipedLeft: () => isInView && handleNext(),
    onSwipedRight: () => isInView && handlePrev(),
    preventScrollOnSwipe: true,
    trackMouse: true,
    trackTouch: true,
    delta: 10,
    swipeDuration: 500,
    touchEventOptions: { passive: false },
  });

  const { ref: swipeRef, ...swipeHandlers } = handlers;

  /* =========================================================
     Render
  ========================================================= */

  return (
    <div
      ref={(node) => {
        swipeRef(node);
        carouselWrapperRef.current = node;
      }}
      className="w-full h-screen relative"
      {...swipeHandlers}
    >
      {isInView && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white text-2xl z-10 hover:scale-110 transition-transform duration-300 ease-out bg-primary/80 rounded-full p-2"
            aria-label="Anterior"
          >
            <IoIosArrowBack />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white text-2xl z-10 hover:scale-110 transition-transform duration-300 ease-out bg-primary/80 rounded-full p-2"
            aria-label="Siguiente"
          >
            <IoIosArrowForward />
          </button>
        </>
      )}

      <div
        ref={containerRef}
        className="w-full relative"
        id="carousel-container"
      >
        {Children.map(children, (child, index) => {
          const enhancedChild = isValidElement(child)
            ? cloneElement(child, {
              isActive: index === activeIndex,
              index,
            } as CarouselCardProps)
            : child;

          return (
            <div
              key={index}
              className={`carousel-card w-full h-[100dvh] absolute origin-center pt-[84px] pb-[45%] sm:pb-[30%] lg:pb-[10%] transition-opacity duration-300 ${isReady ? "opacity-100" : "opacity-0"
                }`}
            >
              {enhancedChild}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroCarousel;
