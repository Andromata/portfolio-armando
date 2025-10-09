import { useRef } from "react";
import { Manrope } from "next/font/google";
import styles from './NotchWrapper.module.css';
import { useMouseTilt } from "../hooks/useMouseTilt";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

interface NotchWrapperProps {
  children: React.ReactNode;
  goPrev: () => void;
  goNext: () => void;
}

const NotchWrapper = ({ children, goPrev, goNext }: NotchWrapperProps) => {
  const notchRef = useRef<HTMLDivElement>(null);

  // Aplicar efecto de mouse tilt
  useMouseTilt({
    targetRef: notchRef,
    intensity: 0.3,      // Intensidad baja para efecto sutil
    maxRotation: 5,      // Máximo 5 grados de rotación
    speed: 0.8,          // Velocidad de transición
    perspective: 3000,   // Perspectiva 3D
  });

  return (
    <div id="notch-wrapper" ref={notchRef} className={`${styles.notchContainer}`} >
      <button id="notch-button-left" className={`${manrope.className} ${styles.notchButton} ${styles.notchLeft}`} onClick={() => goPrev()}> {"<"} </button>
      <button id="notch-button-right" className={`${manrope.className} ${styles.notchButton} ${styles.notchRight}`} onClick={() => goNext()}> {">"} </button>
      {children}
    </div>
  );
};

export default NotchWrapper;