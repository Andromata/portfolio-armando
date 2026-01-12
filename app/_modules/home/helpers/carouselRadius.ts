/**
 * Helper para calcular el radio del carrusel según el ancho de pantalla
 * @param width - Ancho de la ventana en píxeles
 * @returns radio - Radio apropiado para el tamaño de pantalla
 */
export const getCarouselRadius = (width: number): number => {
  if (width >= 1280) {
    return 1200;
  } else if (width >= 1024) {
    return 1100;
  } else if (width >= 768) {
    return 900;
  } else if (width >= 640) {
    return 800;
  } else {
    return 600;
  }
};
