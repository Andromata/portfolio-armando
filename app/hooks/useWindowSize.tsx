"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

interface WindowSize {
  width: number;
  height: number;
}

// Context para compartir el tamaño de ventana
const WindowSizeContext = createContext<WindowSize | undefined>(undefined);

/**
 * Provider que mantiene UNA SOLA instancia del estado de ventana
 * Solo habrá UN listener de resize sin importar cuántos componentes usen el hook
 */
export const WindowSizeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    // Handler para actualizar el estado
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Establecer tamaño inicial
    handleResize();

    // UN SOLO listener para toda la app
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <WindowSizeContext.Provider value={windowSize}>
      {children}
    </WindowSizeContext.Provider>
  );
};

/**
 * Hook para consumir el tamaño de ventana desde cualquier componente
 * @returns { width, height } - Dimensiones actuales de la ventana
 * @throws Error si se usa fuera del WindowSizeProvider
 */
export const useWindowSize = (): WindowSize => {
  const context = useContext(WindowSizeContext);

  if (context === undefined) {
    throw new Error(
      "useWindowSize debe usarse dentro de un WindowSizeProvider"
    );
  }

  return context;
};
