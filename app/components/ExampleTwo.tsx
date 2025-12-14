"use client";
import React, { useRef, useLayoutEffect, useState, useId } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

interface MorphConfig {
  duration?: number;
  ease?: string;
  repeat?: number;
  yoyo?: boolean;
}

/** Configuración individual de cada shape */
interface MorphShape {
  /** Path SVG (el atributo d) */
  path: string;
  /** Escala del shape (default: 1) */
  shapeSize?: number;
  /** Offset vertical en píxeles (default: 0) */
  shapeOffsetY?: number;
  /** Color de relleno específico para este shape (opcional, usa fillColor global si no se define) */
  fillColor?: string;
}

interface TextWithSvgCutoutProps {
  /** Texto a mostrar (string o array de strings para múltiples líneas) */
  text?: string | string[];
  /** Array de shapes para el morphing. El primero es el shape inicial */
  morphShapes: MorphShape[];
  /** Configuración de la animación de morphing */
  morphConfig?: MorphConfig;
  /** Color de relleno global del shape (se usa si el shape no define uno propio) */
  fillColor?: string;
  /** Grosor del stroke interno */
  strokeWidth?: number;
  /** Tamaño de fuente */
  fontSize?: number;
  /** Familia tipográfica */
  fontFamily?: string;
  /** Color del texto fuera del shape */
  fontOutsideColor?: string;
  /** Color del texto dentro del shape */
  fontInsideColor?: string;
  /** Color del stroke del texto dentro del shape */
  fontInsideStrokeColor?: string;
  /** Peso de la fuente */
  fontWeight?: number | string;
  /** Espaciado entre letras */
  letterSpacing?: number | string;
  /** Altura de línea (multiplicador del fontSize) */
  lineHeight?: number;
  /** Clase CSS adicional */
  className?: string;
}

export default function TextWithSvgCutout({
  text = "WOW",
  morphShapes,
  morphConfig = {
    duration: 2,
    ease: "expo.inOut",
    repeat: -1,
    yoyo: true,
  },
  fillColor = "#FFD200",
  strokeWidth = 8,
  fontSize = 150,
  fontFamily = "Arial, sans-serif",
  fontWeight = 900,
  letterSpacing = 0,
  fontOutsideColor = "black",
  fontInsideColor = "white",
  fontInsideStrokeColor = "black",
  lineHeight = 1.2,
  className = "",
}: TextWithSvgCutoutProps) {
  const textLines = Array.isArray(text) ? text : [text];
  const uniqueId = useId();
  const textRef = useRef<SVGTextElement>(null);
  const shapeRefs = useRef<(SVGPathElement | null)[]>([]);
  const mainShapeRef = useRef<SVGPathElement>(null);
  const maskShapeRef = useRef<SVGPathElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [shapeBounds, setShapeBounds] = useState<
    { width: number; height: number; x: number; y: number }[]
  >([]);

  // IDs únicos para las máscaras y clips
  const maskCutId = `mask-cut-${uniqueId}`;
  const maskOutlineId = `mask-outline-${uniqueId}`;
  const clipTextId = `clip-inner-text-${uniqueId}`;

  // Validación
  if (!morphShapes || morphShapes.length === 0) {
    return (
      <div className="text-red-600">
        Error: morphShapes debe tener al menos un shape
      </div>
    );
  }

  // Shape inicial (el primero del array)
  const initialShape = morphShapes[0];

  // Medir el texto y shapes dinámicamente
  useLayoutEffect(() => {
    if (textRef.current) {
      const bounds = textRef.current.getBBox();
      setBox({ width: bounds.width, height: bounds.height });
    }

    // Medir cada shape
    const newBounds: { width: number; height: number; x: number; y: number }[] =
      [];
    shapeRefs.current.forEach((ref) => {
      if (ref) {
        const bounds = ref.getBBox();
        newBounds.push({
          width: bounds.width,
          height: bounds.height,
          x: bounds.x,
          y: bounds.y,
        });
      }
    });
    if (newBounds.length > 0) {
      setShapeBounds(newBounds);
    }
  }, [textLines, morphShapes]);

  const padding = 40;
  const w = box.width + padding * 2;
  const h = box.height + padding * 2;
  const cx = w / 2;
  const cy = h / 2;

  // ¿Están los bounds listos?
  const isReady = shapeBounds.length === morphShapes.length && box.width > 0;

  // Calcular transformación para un shape específico
  const getShapeTransform = (index: number) => {
    const shape = morphShapes[index];
    const bounds = shapeBounds[index];
    if (!bounds)
      return `translate(${cx}, ${cy}) scale(${shape.shapeSize ?? 1})`;

    const scale = shape.shapeSize ?? 1;
    const offsetY = shape.shapeOffsetY ?? 0;

    // Centro del shape original
    const shapeCx = bounds.x + bounds.width / 2;
    const shapeCy = bounds.y + bounds.height / 2;

    // Traslación para centrar
    const translateX = cx - shapeCx * scale;
    const translateY = cy - shapeCy * scale + offsetY;

    return `translate(${translateX}, ${translateY}) scale(${scale})`;
  };

  // Animación de morphing
  useGSAP(() => {
    if (
      morphShapes.length < 2 ||
      !mainShapeRef.current ||
      !maskShapeRef.current ||
      !isReady
    )
      return;

    gsap.registerPlugin(MorphSVGPlugin);

    const duration = morphConfig.duration ?? 2;

    // Crear timeline para morphing secuencial
    const tl = gsap.timeline({
      repeat: morphConfig.repeat ?? -1,
      yoyo: morphConfig.yoyo ?? true,
      delay: duration, // Delay inicial para que el primer shape sea visible
    });

    // Empezamos desde el índice 1 (el 0 ya es el inicial)
    for (let i = 1; i < morphShapes.length; i++) {
      const targetSelector = `#morph-target-${uniqueId}-${i} path`;

      // Animar el shape principal
      tl.to(
        mainShapeRef.current,
        {
          morphSVG: targetSelector,
          duration: duration,
          ease: morphConfig.ease ?? "expo.inOut",
        },
        i === 1 ? 0 : undefined
      );

      // Animar el shape de máscara sincronizadamente
      tl.to(
        maskShapeRef.current,
        {
          morphSVG: targetSelector,
          duration: duration,
          ease: morphConfig.ease ?? "expo.inOut",
        },
        "<"
      );
    }

    return () => {
      tl.kill();
    };
  }, [morphShapes, morphConfig, uniqueId, shapeBounds, isReady]);

  return (
    <div
      className={`relative inline-block transition-opacity duration-300 ${className}`}
      style={{ opacity: isReady ? 1 : 0 }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block">
        <defs>
          {/* Shapes de medición (invisibles) */}
          {morphShapes.map((shape, index) => (
            <path
              key={`measure-${index}`}
              ref={(el) => {
                shapeRefs.current[index] = el;
              }}
              d={shape.path}
              opacity="0"
            />
          ))}

          {/* Shapes target para morphing (invisibles) */}
          {morphShapes.map((shape, index) => (
            <g key={index} id={`morph-target-${uniqueId}-${index}`} opacity="0">
              <path d={shape.path} transform={getShapeTransform(index)} />
            </g>
          ))}

          {/* Shape para las máscaras */}
          <g id={`mask-shape-${uniqueId}`}>
            <path
              ref={maskShapeRef}
              d={initialShape.path}
              transform={getShapeTransform(0)}
            />
          </g>

          {/* Máscara para cortar relleno del texto */}
          <mask id={maskCutId}>
            <rect width={w} height={h} fill="white" />
            <use href={`#mask-shape-${uniqueId}`} fill="black" />
          </mask>

          {/* Máscara para mostrar outline solo dentro de la forma */}
          <mask id={maskOutlineId}>
            <rect width={w} height={h} fill="black" />
            <use href={`#mask-shape-${uniqueId}`} fill="white" />
          </mask>

          {/* Clip para lograr stroke "hacia adentro" */}
          <clipPath id={clipTextId}>
            <text
              x={cx}
              y={cy}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={fontSize}
              fontFamily={fontFamily}
              fontWeight={fontWeight}
              letterSpacing={letterSpacing}
            >
              {textLines.map((line, index) => {
                const totalLines = textLines.length;
                const lineOffset =
                  (index - (totalLines - 1) / 2) * fontSize * lineHeight;
                return (
                  <tspan
                    key={index}
                    x={cx}
                    dy={index === 0 ? lineOffset : fontSize * lineHeight}
                  >
                    {line}
                  </tspan>
                );
              })}
            </text>
          </clipPath>
        </defs>

        {/* Shape principal visible - con ref para morphing */}
        <path
          ref={mainShapeRef}
          d={initialShape.path}
          transform={getShapeTransform(0)}
          fill={initialShape.fillColor ?? fillColor}
        />

        {/* Texto relleno recortado por la forma */}
        <text
          ref={textRef}
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          letterSpacing={letterSpacing}
          fill={fontOutsideColor}
          mask={`url(#${maskCutId})`}
        >
          {textLines.map((line, index) => {
            const totalLines = textLines.length;
            const lineOffset =
              (index - (totalLines - 1) / 2) * fontSize * lineHeight;
            return (
              <tspan
                key={index}
                x={cx}
                dy={index === 0 ? lineOffset : fontSize * lineHeight}
              >
                {line}
              </tspan>
            );
          })}
        </text>

        {/* Outline interno dentro de la forma */}
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          letterSpacing={letterSpacing}
          fill={fontInsideColor}
          stroke={fontInsideStrokeColor}
          strokeWidth={strokeWidth}
          mask={`url(#${maskOutlineId})`}
          clipPath={`url(#${clipTextId})`}
        >
          {textLines.map((line, index) => {
            const totalLines = textLines.length;
            const lineOffset =
              (index - (totalLines - 1) / 2) * fontSize * lineHeight;
            return (
              <tspan
                key={index}
                x={cx}
                dy={index === 0 ? lineOffset : fontSize * lineHeight}
              >
                {line}
              </tspan>
            );
          })}
        </text>
      </svg>
    </div>
  );
}
