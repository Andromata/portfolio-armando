import { useEffect, useState, RefObject } from "react";

interface UseInViewOptions {
  /** Umbral de visibilidad (0-1). Default: 0.3 (30%) */
  threshold?: number;
  /** Margen alrededor del viewport. Default: "0px" */
  rootMargin?: string;
  /** Si true, solo se activa una vez. Default: false */
  triggerOnce?: boolean;
}

/**
 * Hook para detectar cuando un elemento está en el viewport
 * @param ref - Referencia al elemento DOM a observar
 * @param options - Opciones de configuración
 * @returns isInView - true cuando el elemento está visible
 */
export const useInView = (
  ref: RefObject<Element | null>,
  options: UseInViewOptions = {}
): boolean => {
  const { threshold = 0.3, rootMargin = "0px", triggerOnce = false } = options;
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            // Si triggerOnce está activo, desconectar después de la primera detección
            if (triggerOnce) {
              observer.disconnect();
            }
          } else if (!triggerOnce) {
            // Solo actualizar a false si no es triggerOnce
            setIsInView(false);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, triggerOnce]);

  return isInView;
};
