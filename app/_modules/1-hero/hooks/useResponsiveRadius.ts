import { useWindowSize } from "@/app/hooks";
import { getCarouselRadius } from "../helpers/carouselRadius";

/**
 * Hook para obtener el radio responsivo del carrusel según el tamaño de ventana
 * @returns radius - El radio apropiado para el tamaño actual de pantalla
 */
export const useResponsiveRadius = (): number => {
  const { width } = useWindowSize();
  return getCarouselRadius(width);
};
