import { useWindowSize } from "@/app/hooks";
import { getHeroThreeFontSizes } from "../helpers/calculateFontSize";

/**
 * Hook para obtener los tamaños de fuente responsive de HeroThree
 * @returns baseFontSize (tamaño en reposo) y expandedFontSize (tamaño animado)
 */
export const useHeroThreeFontSizes = (): {
  baseFontSize: string;
  expandedFontSize: string;
} => {
  const { width } = useWindowSize();
  return getHeroThreeFontSizes(width);
};
