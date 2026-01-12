import { useWindowSize } from "@/app/hooks";
import { getResponsiveAnimationPosition } from "../utils/helpers";

/**
 * Hook para obtener los tamaños de fuente responsive de HeroThree
 * @returns baseFontSize (tamaño en reposo) y expandedFontSize (tamaño animado)
 */
export const useResponsiveAnimationPosition = (): Record<string, any> => {
  const { width } = useWindowSize();
  return getResponsiveAnimationPosition(width);
};
