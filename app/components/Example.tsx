"use client";
import React, { useRef, useLayoutEffect, useState } from "react";

export default function MaskedText({
  text = "WOW",
  skullPath,
  width = 500,
  height = 500,
  fontSize = 120,
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [transform, setTransform] = useState("");

  // Medir y centrar el path automáticamente
  useLayoutEffect(() => {
    if (!pathRef.current) return;

    const box = pathRef.current.getBBox();
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;

    // centro del SVG
    const svgCenterX = width / 2;
    const svgCenterY = height / 2;

    // mover el path al centro del SVG
    const tx = svgCenterX - centerX;
    const ty = svgCenterY - centerY;

    setTransform(`translate(${tx}, ${ty})`);
  }, [skullPath, width, height]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <mask id="text-mask">
          <rect width="100%" height="100%" fill="black" />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={fontSize}
            fontWeight="bold"
            fill="white"
          >
            {text}
          </text>
        </mask>
      </defs>

      {/* el path original, invisible, usado solo para medir */}
      <path ref={pathRef} d={skullPath} fill="none" opacity="0" />

      {/* path visible, centrado automáticamente */}
      <path
        d={skullPath}
        fill="#E63946"
        mask="url(#text-mask)"
        transform={transform}
      />
    </svg>
  );
}
