export const getResponsiveAnimationPosition = (
  width: number
): Record<string, any> => {
  // Si el width es 0 (inicial), usar window.innerWidth como fallback
  const actualWidth =
    width === 0 && typeof window !== "undefined" ? window.innerWidth : width;

  if (actualWidth < 768) {
    return {
      animationOne: {
        start: "top 50%",
        end: "top 20%",
      },
      animationTwo: {
        start: "top 20%",
      },
    };
  }

  if (width < 1024) {
    return {
      animationOne: {
        start: "top 40%",
        end: "top top",
      },
      animationTwo: {
        start: "top top",
      },
    };
  }

  return {
    animationOne: {
      start: "top 40%",
      end: "top top",
    },
    animationTwo: {
      start: "top top",
    },
  };
};
