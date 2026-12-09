"use client";

import { forwardRef, useRef, useEffect, useImperativeHandle, useMemo } from "react";
import gsap from "gsap";

export interface WorkflowPathProps {
  className?: string;
  /** Colores del gradiente (de inicio a fin) */
  gradientColors?: string[];
  /** Ancho base del trazo (en unidades del viewBox) */
  strokeWidth?: number;
  /** Si el radio de los círculos varía dinámicamente */
  dynamicRadius?: boolean;
  /** Radio mínimo y máximo para variación */
  radiusMin?: number;
  radiusMax?: number;
  /** Radio inicial y final */
  radiusStart?: number;
  radiusEnd?: number;
  /** Número de puntos de control para variación de radio */
  radiusControlPoints?: number;
  /** Densidad de círculos (más alto = más denso) */
  density?: number;

  // === NUEVAS PROPS PARA PATH PROCEDURAL ===
  /** Ancho total del path en unidades arbitrarias (ej: 5000 para 5x viewport) */
  totalWidth?: number;
  /** Altura total disponible para el path (amplitud vertical) */
  totalHeight?: number;
  /** Número de segmentos curvos (más = más complejo y fluido) */
  numSegments?: number;
  /** Amplitud vertical máxima como fracción del totalHeight (0.1 a 0.8 recomendado) */
  amplitude?: number;
  /** Posición Y inicial (0 = arriba, 1 = abajo, 0.5 = centro) */
  startY?: number;
  /** Posición Y final */
  endY?: number;
  /** Semilla para path reproducible (mismo seed = mismo path) */
  seed?: number;
  /** Padding alrededor del path para el viewBox */
  padding?: number;
}

export interface WorkflowPathRef {
  setProgress: (progress: number) => void;
  getProgress: () => number;
}

// Función para generar número pseudo-aleatorio reproducible
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const ProceduralPath = forwardRef<WorkflowPathRef, WorkflowPathProps>(
  (
    {
      className = "",
      gradientColors = ["#030104", "#E63946"],
      strokeWidth = 170,
      dynamicRadius = true,
      radiusMin = 20,
      radiusMax = 85,
      radiusStart,
      radiusEnd,
      radiusControlPoints = 6,
      density = 0.15,

      // Props procedurales
      totalWidth = 5000,
      totalHeight = 1600,
      numSegments = 20,
      amplitude = 0.6,
      startY = 0.5,
      endY = 0.5,
      seed = 12345,
      padding = 300,
    },
    ref
  ) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const circlesGroupRef = useRef<SVGGElement>(null);
    const progressRef = useRef(0);
    const circlesRef = useRef<SVGCircleElement[]>([]);

    useImperativeHandle(ref, () => ({
      setProgress: (progress: number) => {
        progressRef.current = Math.max(0, Math.min(1, progress));
        updateCirclesVisibility(circlesRef.current, progressRef.current);
      },
      getProgress: () => progressRef.current,
    }));

    // The path is a pure function of its inputs: derive it, don't store it.
    const pathD = useMemo(
      () => buildPath({ seed, totalWidth, totalHeight, numSegments, amplitude, startY, endY }),
      [seed, totalWidth, totalHeight, numSegments, amplitude, startY, endY]
    );

    // Compare colors by value: callers often pass a new array literal each render.
    const colorsKey = gradientColors.join("|");

    // Generate the dots along the path (DOM work, so it lives in an effect).
    useEffect(() => {
      const path = pathRef.current;
      const group = circlesGroupRef.current;
      if (!pathD || !path || !group) return;

      const colors = colorsKey.split("|");
      while (group.firstChild) group.removeChild(group.firstChild);
      const circles: SVGCircleElement[] = [];

      const pathLength = path.getTotalLength();
      const numberOfDots = Math.ceil(density * pathLength);

      const baseRadius = strokeWidth / 2;
      const startR = radiusStart ?? radiusMin;
      const endR = radiusEnd ?? radiusMax;

      // Puntos de control para radio (con semilla: mismo seed, misma forma)
      let controlPoints: number[] = [];
      if (dynamicRadius && radiusControlPoints > 0) {
        let rng = seed + 9973;
        controlPoints = [startR];
        for (let i = 1; i < radiusControlPoints - 1; i++) {
          controlPoints.push(radiusMin + seededRandom(rng++) * (radiusMax - radiusMin));
        }
        controlPoints.push(endR);
      }

      for (let i = 0; i < numberOfDots; i++) {
        const t = i / numberOfDots;
        const point = path.getPointAtLength(t * pathLength);

        let radius: number;
        if (dynamicRadius && controlPoints.length > 1) {
          radius = interpolateWithEasing(controlPoints, t);
        } else if (dynamicRadius) {
          radius = startR + (endR - startR) * t;
        } else {
          radius = baseRadius;
        }

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", point.x.toString());
        circle.setAttribute("cy", point.y.toString());
        circle.setAttribute("r", Math.max(0, radius).toString());
        circle.setAttribute("fill", interpolateColors(colors, t));
        circle.style.opacity = "0";

        group.appendChild(circle);
        circles.push(circle);
      }

      circlesRef.current = circles;
      updateCirclesVisibility(circles, progressRef.current);
    }, [
      pathD,
      colorsKey,
      seed,
      strokeWidth,
      dynamicRadius,
      radiusMin,
      radiusMax,
      radiusStart,
      radiusEnd,
      radiusControlPoints,
      density,
    ]);

    // ViewBox con padding
    const viewBox = `-${padding} -${padding} ${totalWidth + padding * 2} ${
      totalHeight + padding * 2
    }`;

    return (
      <svg
        ref={svgRef}
        aria-hidden="true"
        focusable="false"
        className={`${className} absolute inset-0 w-full h-full`}
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Path invisible de referencia */}
        <path ref={pathRef} d={pathD} fill="none" stroke="transparent" />

        {/* Círculos que forman la línea animada */}
        <g ref={circlesGroupRef} />
      </svg>
    );
  }
);

function updateCirclesVisibility(circles: SVGCircleElement[], progress: number) {
  const visibleCount = Math.floor(circles.length * progress);
  circles.forEach((circle, idx) => {
    circle.style.opacity = idx < visibleCount ? "1" : "0";
  });
}

interface PathParams {
  seed: number;
  totalWidth: number;
  totalHeight: number;
  numSegments: number;
  amplitude: number;
  startY: number;
  endY: number;
}

/** Procedural path with smooth curves. Same params, same path. */
function buildPath({ seed, totalWidth, totalHeight, numSegments, amplitude, startY, endY }: PathParams): string {
  let rng = seed;
  const rand = () => seededRandom(rng++);

  const segmentWidth = totalWidth / numSegments;
  const maxDeviation = (totalHeight * amplitude) / 2;

  let d = `M 0 ${startY * totalHeight}`;

  for (let i = 1; i <= numSegments; i++) {
    const progress = i / numSegments;
    const targetY = startY * totalHeight + progress * (endY - startY) * totalHeight;
    const x = i * segmentWidth;

    // Punto destino con variación orgánica
    const y = targetY + (rand() - 0.5) * maxDeviation * (1 - Math.abs(progress - 0.5) * 0.5);

    // Control points para curva suave
    const cp1x = x - segmentWidth * (0.3 + rand() * 0.3);
    const cp1y = y + (rand() - 0.5) * maxDeviation * 0.5;

    const cp2x = x - segmentWidth * (0.1 + rand() * 0.2);
    const cp2y = y + (rand() - 0.5) * maxDeviation * 0.3;

    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`;
  }

  return d;
}

// Funciones auxiliares
function interpolateColors(colors: string[], t: number): string {
  if (colors.length === 1) return colors[0];
  if (colors.length === 2)
    return gsap.utils.interpolate(colors[0], colors[1], t);

  const segments = colors.length - 1;
  const segment = Math.min(Math.floor(t * segments), segments - 1);
  const localT = t * segments - segment;
  return gsap.utils.interpolate(colors[segment], colors[segment + 1], localT);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function interpolateWithEasing(controlPoints: number[], t: number): number {
  if (controlPoints.length <= 1) return controlPoints[0] || 0;
  if (t <= 0) return controlPoints[0];
  if (t >= 1) return controlPoints[controlPoints.length - 1];

  const segments = controlPoints.length - 1;
  const rawSegment = t * segments;
  const segment = Math.floor(rawSegment);
  const localT = rawSegment - segment;
  const easedT = easeInOutCubic(localT);

  const start = controlPoints[segment];
  const end = controlPoints[Math.min(segment + 1, controlPoints.length - 1)];
  return start + (end - start) * easedT;
}

ProceduralPath.displayName = "ProceduralPath";

export default ProceduralPath;
