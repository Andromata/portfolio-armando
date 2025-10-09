import { useEffect, RefObject } from "react";
import gsap from "gsap";

interface UseMouseTiltProps {
  targetRef: RefObject<HTMLElement | null>;
  intensity?: number;        // Intensidad del efecto (0-1)
  maxRotation?: number;      // Rotación máxima en grados
  speed?: number;            // Velocidad de la animación
  perspective?: number;      // Perspectiva 3D
}

export const useMouseTilt = ({
  targetRef,
  intensity = 0.5,
  maxRotation = 10,
  speed = 0.5,
  perspective = 1000
}: UseMouseTiltProps) => {
  
  useEffect(() => {
    const element = targetRef.current;
    if (!element) return;

    // Configurar perspectiva 3D
    element.style.transformStyle = "preserve-3d";
    element.style.perspective = `${perspective}px`;

    const handleMouseMove = (e: MouseEvent) => {
      // Obtener dimensiones del elemento
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calcular posición del mouse relativa al centro
      // Valores entre -1 y 1
      const mouseX = (e.clientX - centerX) / (rect.width / 2);
      const mouseY = (e.clientY - centerY) / (rect.height / 2);

      // Calcular rotación
      // Si el mouse está a la derecha, rotar hacia la izquierda (y viceversa)
      const rotateY = mouseX * maxRotation * intensity;
      // Si el mouse está abajo, rotar hacia arriba (y viceversa)
      const rotateX = -mouseY * maxRotation * intensity;

      // Aplicar transformación con GSAP
      gsap.to(element, {
        rotationX: rotateX,
        rotationY: rotateY,
        duration: speed,
        ease: "power2.out",
        transformPerspective: perspective,
      });
    };

    const handleMouseLeave = () => {
      // Volver a la posición original
      gsap.to(element, {
        rotationX: 0,
        rotationY: 0,
        duration: speed * 1.5,
        ease: "power2.out",
      });
    };

    // Agregar listeners
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    // Cleanup
    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [targetRef, intensity, maxRotation, speed, perspective]);
};

