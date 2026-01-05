"use client";
import {
  forwardRef,
  useRef,
  useEffect,
  useImperativeHandle,
  useId,
  useState,
} from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

// Registrar plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(MotionPathPlugin);
}

// Path data extraído para reutilizar
const PATH_D =
  "M139.828 522.047C72.3279 729.547 47.3279 886.547 182.328 952.919C283.622 1002.72 537.828 965.547 441.328 437.547C439.845 429.435 360.643 171.692 545.328 62.4193C824.828 -102.953 1125.05 323.038 824.828 498.547C526.328 673.047 713.328 1055.55 983.328 991.547C1253.33 927.547 1294.33 333.547 1573.83 399.547C1749.24 440.969 1681.83 677.214 1551.83 712.047C1421.83 746.881 1253.19 595.419 1324.01 343.919C1394.83 92.4195 1662.54 15.1231 1740.33 26.4192C2126.83 82.5471 1778.78 455.335 1962.33 600C2103.33 711.128 2191.83 600 2274.83 538.5C2374.33 484 2438.42 501.814 2476.83 538.5C2554.83 613.001 2523.38 792.534 2191.83 949.5C1890.83 1092 2311.83 1455 2839.83 1172C3066.96 1050.26 3013.83 780.001 2757.33 538.5C2643.05 430.905 2723.83 248.001 2933.33 317.001C3142.83 386.001 3155.83 183 3071.33 89.5003C3003.73 14.7003 2963.06 -39.2041 2933.33 -92.9996C2891.33 -168.999 2880.57 -306.212 3044.83 -249C3178.33 -202.5 3287.33 -155.5 3394.33 -66.4994C3481.86 6.30562 3586.92 137.961 3470.33 219C3358.83 296.5 3164.83 364.953 3211.83 538.5C3258.83 712.047 3574.71 740.485 3650.83 689C3822.33 573 3702.33 385.999 3492.83 484C3372.72 540.182 3191.74 718.408 3263.33 858C3303.33 936 3437.42 1019.64 3650.83 1038.5C3775.33 1049.5 3899.83 1031.5 3966.83 1000.5C4175.47 903.963 4086.54 641.831 4049.33 555.001C4007.33 457 4067.33 368.839 4125.33 343.919";

export interface WorkflowPathProps {
  className?: string;
  /** Colores del gradiente (de inicio a fin) */
  gradientColors?: string[];
  /** Ancho base del trazo */
  strokeWidth?: number;
  /** Si el radio debe variar dinámicamente */
  dynamicRadius?: boolean;
  /** Radio mínimo */
  radiusMin?: number;
  /** Radio máximo */
  radiusMax?: number;
  /** Radio inicial (por defecto = radiusMin) */
  radiusStart?: number;
  /** Radio final (por defecto = radiusMax) */
  radiusEnd?: number;
  /** Número de puntos de control para la variación del radio */
  radiusControlPoints?: number;
  /** Densidad de círculos (multiplicador, 1 = normal) */
  density?: number;
  /** Ancho total del path (opcional, si no se pasa toma el ancho del contenedor automáticamente) */
  totalWidth?: number;
  /** Si es true, usa el ancho del contenedor automáticamente (ignora totalWidth) */
  autoWidth?: boolean;
}

export interface WorkflowPathRef {
  /** Establece el progreso del dibujo (0 a 1) */
  setProgress: (progress: number) => void;
  /** Obtiene el progreso actual */
  getProgress: () => number;
}

const WorkflowPath = forwardRef<WorkflowPathRef, WorkflowPathProps>(
  (
    {
      className,
      gradientColors = ["#030104", "#E63946"],
      strokeWidth = 170,
      dynamicRadius = false,
      radiusMin = 20,
      radiusMax = 85,
      radiusStart,
      radiusEnd,
      radiusControlPoints = 5,
      density = 0.15,
      totalWidth,
      autoWidth = false,
    },
    ref
  ) => {
    const uniqueId = useId().replace(/:/g, "");
    const svgRef = useRef<SVGSVGElement>(null);
    const circlesGroupRef = useRef<SVGGElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const progressRef = useRef(0);
    const circlesRef = useRef<SVGCircleElement[]>([]);
    const controlPointsRef = useRef<number[]>([]);
    const [containerWidth, setContainerWidth] = useState<number>(0);
    const [containerHeight, setContainerHeight] = useState<number>(0);

    // Detectar el ancho del contenedor automáticamente si autoWidth es true
    useEffect(() => {
      if (!autoWidth || !svgRef.current) return;

      const updateWidth = () => {
        if (svgRef.current) {
          const parent = svgRef.current.parentElement;
          if (parent) {
            const width = parent.offsetWidth;
            const height = parent.offsetHeight;
            setContainerWidth(width);
            setContainerHeight(height);
          }
        }
      };

      // Actualizar inicialmente
      updateWidth();

      // Observar cambios de tamaño
      const resizeObserver = new ResizeObserver(updateWidth);
      const parent = svgRef.current.parentElement;
      if (parent) {
        resizeObserver.observe(parent);
      }

      return () => {
        resizeObserver.disconnect();
      };
    }, [autoWidth]);

    // Exponer métodos al padre
    useImperativeHandle(ref, () => ({
      setProgress: (progress: number) => {
        // El progreso siempre va de 0 a 1 (0% a 100%)
        progressRef.current = Math.max(0, Math.min(1, progress));
        updateCirclesVisibility();
      },
      getProgress: () => progressRef.current,
    }));

    // Función para actualizar visibilidad de círculos según progreso
    const updateCirclesVisibility = () => {
      const circles = circlesRef.current;
      const progress = progressRef.current;
      const visibleCount = Math.floor(circles.length * progress);

      circles.forEach((circle, idx) => {
        if (circle) {
          circle.style.opacity = idx < visibleCount ? "1" : "0";
        }
      });
    };

    useEffect(() => {
      if (!svgRef.current || !circlesGroupRef.current || !pathRef.current)
        return;

      const path = pathRef.current;
      const group = circlesGroupRef.current;

      // Limpiar círculos anteriores
      while (group.firstChild) {
        group.removeChild(group.firstChild);
      }
      circlesRef.current = [];

      // Calcular número de círculos basado en la longitud del path
      const pathLength = path.getTotalLength();
      const numberOfDots = Math.ceil(density * pathLength);

      // Calcular radios base
      const baseRadius = strokeWidth / 2;
      const startR = radiusStart ?? radiusMin;
      const endR = radiusEnd ?? radiusMax;

      // Generar puntos de control aleatorios para el radio
      if (dynamicRadius && radiusControlPoints > 0) {
        const points: number[] = [startR]; // Siempre empieza en startR

        // Generar puntos intermedios aleatorios
        for (let i = 1; i < radiusControlPoints - 1; i++) {
          const randomRadius =
            radiusMin + Math.random() * (radiusMax - radiusMin);
          points.push(randomRadius);
        }

        points.push(endR); // Siempre termina en endR
        controlPointsRef.current = points;
      }

      // Crear círculos
      for (let idx = 0; idx < numberOfDots; idx++) {
        const circle = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle"
        );

        // Calcular radio (constante o dinámico con puntos de control)
        let radius: number;
        if (dynamicRadius && controlPointsRef.current.length > 1) {
          const t = idx / numberOfDots;
          radius = interpolateWithEasing(controlPointsRef.current, t);
        } else if (dynamicRadius) {
          // Fallback lineal si no hay puntos de control
          const t = idx / numberOfDots;
          radius = startR + (endR - startR) * t;
        } else {
          radius = baseRadius;
        }

        // Calcular color interpolado
        const colorT = idx / numberOfDots;
        const color = interpolateColors(gradientColors, colorT);

        // Obtener posición en el path
        const point = path.getPointAtLength((idx / numberOfDots) * pathLength);

        // Configurar círculo
        circle.setAttribute("cx", point.x.toString());
        circle.setAttribute("cy", point.y.toString());
        circle.setAttribute("r", Math.max(0, radius).toString());
        circle.setAttribute("fill", color);
        circle.style.opacity = "0"; // Inicialmente oculto

        group.appendChild(circle);
        circlesRef.current.push(circle);
      }

      // Aplicar progreso inicial
      updateCirclesVisibility();

      return () => {
        // Cleanup
        circlesRef.current = [];
      };
    }, [
      gradientColors,
      strokeWidth,
      dynamicRadius,
      radiusMin,
      radiusMax,
      radiusStart,
      radiusEnd,
      radiusControlPoints,
      density,
      totalWidth,
      autoWidth,
      containerWidth,
    ]);

    const originalPathWidth = 4419;
    const originalPathHeight = 1024;
    const offsetY = originalPathHeight - containerHeight;
    const effectiveHeight =
      autoWidth && containerHeight > 0
        ? containerHeight
        : originalPathHeight || 0;
    const effectiveWidth =
      autoWidth && containerWidth > 0 ? containerWidth : totalWidth || 0;
    const scaleX = effectiveWidth > 0 ? effectiveWidth / originalPathWidth : 1;

    return (
      <svg
        ref={svgRef}
        className={`${className || ""}`}
        width="100%"
        height="1024"
        viewBox={
          effectiveWidth > 0
            ? `-50 ${offsetY} ${effectiveWidth} ${effectiveHeight}`
            : `-50 ${offsetY} 4419 ${effectiveHeight}`
        }
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grupo con transformación para escalar horizontalmente */}
        <g transform={`scale(${scaleX}, 1)`}>
          {/* Path invisible para referencia */}
          <path
            ref={pathRef}
            d={PATH_D}
            stroke="transparent"
            strokeWidth="1"
            fill="none"
          />

          {/* Grupo de círculos que forman el gradiente */}
          <g ref={circlesGroupRef} id={`gradient-circles-${uniqueId}`} />
        </g>
      </svg>
    );
  }
);

/**
 * Interpola entre múltiples colores
 */
function interpolateColors(colors: string[], t: number): string {
  if (colors.length === 1) return colors[0];
  if (colors.length === 2)
    return gsap.utils.interpolate(colors[0], colors[1], t);

  // Para múltiples colores, encontrar el segmento correcto
  const segments = colors.length - 1;
  const segment = Math.min(Math.floor(t * segments), segments - 1);
  const localT = t * segments - segment;

  return gsap.utils.interpolate(colors[segment], colors[segment + 1], localT);
}

/**
 * Función de easing: ease-in-out (acelera y desacelera)
 */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Interpola entre puntos de control con easing
 * @param controlPoints - Array de valores de radio en puntos de control
 * @param t - Progreso normalizado (0 a 1)
 * @returns Radio interpolado con easing
 */
function interpolateWithEasing(controlPoints: number[], t: number): number {
  if (controlPoints.length === 0) return 0;
  if (controlPoints.length === 1) return controlPoints[0];
  if (t <= 0) return controlPoints[0];
  if (t >= 1) return controlPoints[controlPoints.length - 1];

  // Encontrar el segmento correcto
  const segments = controlPoints.length - 1;
  const rawSegment = t * segments;
  const segment = Math.floor(rawSegment);
  const localT = rawSegment - segment;

  // Aplicar easing al progreso local
  const easedT = easeInOutCubic(localT);

  // Interpolar entre los dos puntos de control
  const startValue = controlPoints[segment];
  const endValue =
    controlPoints[Math.min(segment + 1, controlPoints.length - 1)];

  return startValue + (endValue - startValue) * easedT;
}

WorkflowPath.displayName = "WorkflowPath";

export default WorkflowPath;
