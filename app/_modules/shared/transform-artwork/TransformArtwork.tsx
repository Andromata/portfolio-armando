"use client";

import { useId, type ReactNode, type Ref } from "react";
import {
  TRANSFORM_COLORS,
  TRANSFORM_SHAPES,
  TRANSFORM_TEXT_OVER_D,
  TRANSFORM_TEXT_UNDER_D,
  TRANSFORM_VIEWBOX,
  type TransformShapeId,
} from "./artwork";

export interface TransformArtworkProps {
  /** Ref to the clip path's <path>, the element that morphs. */
  clipRef?: Ref<SVGPathElement>;
  /** Shape the clip starts as. */
  initialShape?: TransformShapeId;
  /** Accessible name. Without it the artwork is decorative (aria-hidden). */
  title?: string;
  className?: string;
  /** Extra layers drawn in the same coordinate space, above the lettering. */
  children?: ReactNode;
}

/**
 * The TRANSFORM composition: dark lettering, with the red lettering revealed
 * through a clip path shaped like the current morph shape.
 *
 * Every instance gets its own clipPath id, so the hero and the Lab can render
 * it at the same time without `url(#…)` references resolving to the wrong one.
 */
export default function TransformArtwork({
  clipRef,
  initialShape = "skull",
  title,
  className,
  children,
}: TransformArtworkProps) {
  const clipId = `transform-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox={TRANSFORM_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path ref={clipRef} d={TRANSFORM_SHAPES[initialShape]} />
        </clipPath>
      </defs>
      <path fill={TRANSFORM_COLORS.under} d={TRANSFORM_TEXT_UNDER_D} />
      <path fill={TRANSFORM_COLORS.over} clipPath={`url(#${clipId})`} d={TRANSFORM_TEXT_OVER_D} />
      {children}
    </svg>
  );
}
