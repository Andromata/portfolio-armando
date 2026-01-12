/**
 * Calcula el tamaño de fuente responsive según la longitud del texto
 * @param textLength - Longitud del texto (número de caracteres)
 * @returns Objeto con clases de Tailwind para diferentes breakpoints
 */
export const calculateHighlightSize = (textLength: number) => {
  // Palabras cortas (1-4 letras): VIBE
  if (textLength <= 4) {
    return {
      mobile: "text-8xl tracking-[0.05em]",
      tablet: "text-8xl",
      desktop: "text-9xl",
    };
  }

  // Palabras medianas (5-7 letras): VIBRAN, VIBRENT, VIBRANO
  if (textLength <= 7) {
    return {
      mobile: "text-7xl tracking-[0.05em]",
      tablet: "text-8xl",
      desktop: "text-9xl",
    };
  }

  // Palabras largas (8-10 letras): BEGEISTERN
  if (textLength <= 10) {
    return {
      mobile: "text-5xl tracking-[-0.02em]",
      tablet: "text-7xl",
      desktop: "text-9xl",
    };
  }

  // Palabras muy largas (11+ letras)
  return {
    mobile: "text-5xl tracking-[0.02em]",
    tablet: "text-7xl",
    desktop: "text-9xl",
  };
};

/**
 * Convierte el objeto de tamaños en una cadena de clases de Tailwind
 */
export const getHighlightClasses = (textLength: number): string => {
  const sizes = calculateHighlightSize(textLength);
  return `${sizes.mobile} sm:${sizes.tablet} lg:${sizes.desktop}`;
};

/**
 * Calcula los tamaños de fuente para HeroThree según el ancho de pantalla
 * @param width - Ancho de la ventana en píxeles
 * @returns baseFontSize (tamaño en reposo) y expandedFontSize (tamaño animado)
 */
export const getHeroThreeFontSizes = (
  width: number
): { baseFontSize: string; expandedFontSize: string } => {
  if (width < 768) {
    return {
      baseFontSize: "2.5rem",
      expandedFontSize: "3.5rem",
    };
  } else if (width < 1024) {
    return {
      baseFontSize: "4.5rem",
      expandedFontSize: "5.5rem",
    };
  } else {
    return {
      baseFontSize: "6rem",
      expandedFontSize: "10rem",
    };
  }
};
