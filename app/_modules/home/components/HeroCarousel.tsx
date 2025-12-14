"use client";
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

export interface HeroCarouselProps {
  children: ReactNode[];
  /** Radio del círculo (default: 600) */
  radius?: number;
  /** Duración de la animación en ms (default: 400) */
  animationDuration?: number;
  /** Callback cuando cambia el elemento activo */
  onActiveChange?: (index: number) => void;
  /** Índice inicial (default: 0) */
  initialIndex?: number;
}

/**
 * Props que reciben los children del carousel
 */
export interface CarouselCardProps {
  /** Si esta card está activa (visible en el centro) */
  isActive: boolean;
  /** Índice de la card en el carousel */
  index: number;
}

const HeroCarousel = ({
  children,
  radius = 600,
  animationDuration = 400,
  onActiveChange,
  initialIndex = 0,
}: HeroCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const thetaRef = useRef(
    -Math.PI / 2 - initialIndex * ((2 * Math.PI) / Children.count(children))
  );
  const animationRef = useRef<number | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const total = Children.count(children);
  const step = (2 * Math.PI) / total;
  const duration = animationDuration;
  const R = radius;

  const render = useCallback(
    (angle: number) => {
      if (!containerRef.current) return;

      const cards = containerRef.current.querySelectorAll(".carousel-card");
      if (cards.length === 0) return;

      // Centro X: mitad del viewport
      const cx = window.innerWidth / 2;
      // Centro Y: más abajo del viewport para que la card superior quede centrada
      const cy = window.innerHeight * 0.5 + R;

      cards.forEach((card, i) => {
        const ang = angle + i * step;
        const x = cx + R * Math.cos(ang);
        const y = cy + R * Math.sin(ang);

        const cardEl = card as HTMLElement;
        cardEl.style.transform = `
          translate(${x - cardEl.offsetWidth / 2}px, ${
          y - cardEl.offsetHeight / 2
        }px)
          rotate(${ang + Math.PI / 2}rad)
        `;
      });
    },
    [step, R]
  );

  const animateTo = useCallback(
    (targetTheta: number, newActiveIndex: number) => {
      const start = thetaRef.current;
      const delta = targetTheta - start;
      const startTime = performance.now();

      const animate = (time: number) => {
        const elapsed = time - startTime;
        const t = Math.min(elapsed / duration, 1);
        const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        const current = start + delta * ease;
        render(current);

        if (t < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          thetaRef.current = targetTheta;
          setActiveIndex(newActiveIndex);
          onActiveChange?.(newActiveIndex);
        }
      };

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      animationRef.current = requestAnimationFrame(animate);
    },
    [render, duration, onActiveChange]
  );

  const handleNext = useCallback(() => {
    const newIndex = (activeIndex + 1) % total;
    animateTo(thetaRef.current - step, newIndex);
  }, [animateTo, step, activeIndex, total]);

  const handlePrev = useCallback(() => {
    const newIndex = (activeIndex - 1 + total) % total;
    animateTo(thetaRef.current + step, newIndex);
  }, [animateTo, step, activeIndex, total]);

  // Render inicial y resize
  useEffect(() => {
    // Render inicial
    render(thetaRef.current);
    // Mostrar cards después del primer render
    setIsReady(true);

    const handleResize = () => render(thetaRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [render]);

  return (
    <div className="w-full h-full">
      {/* Contenedor de cards */}
      <div ref={containerRef} className="w-full h-full relative">
        {Children.map(children, (child, index) => {
          // Clonar el child y añadirle las props de carousel
          const enhancedChild = isValidElement(child)
            ? cloneElement(child, {
                isActive: index === activeIndex,
                index,
              } as CarouselCardProps)
            : child;

          return (
            <div
              key={index}
              className={`carousel-card absolute origin-center transition-opacity duration-300 ${
                isReady ? "opacity-100" : "opacity-0"
              }`}
            >
              {enhancedChild}
            </div>
          );
        })}
      </div>

      {/* Controles */}
      <div className="fixed bottom-[100px] left-1/2 -translate-x-1/2 flex gap-4 z-[100]">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;
