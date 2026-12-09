import gsap from "gsap";
import { TRANSFORM_SHAPES, type TransformShapeId } from "./artwork";

/**
 * Animation primitives for the TRANSFORM artwork. They create single tweens;
 * how tweens are sequenced (loop, scrub, play/pause) belongs to each consumer.
 * Requires MorphSVGPlugin (registered in GsapInitializer).
 */

/** Original hero timing: 2s morphs with expo.inOut and a 0.5s hold between shapes. */
export const TRANSFORM_MORPH_TIMING = {
  duration: 2,
  ease: "expo.inOut",
  hold: 0.5,
} as const;

export interface MorphVars {
  duration?: number;
  ease?: string;
  /** MorphSVG point-matching hint. "auto" lets the plugin search for the best start point. */
  shapeIndex?: number | "auto";
  /** MorphSVG subpath-matching strategy. */
  map?: "size" | "position" | "complexity";
}

/** Tween `path` into one of the TRANSFORM shapes. Shapes are passed as raw path data. */
export function morphTo(path: SVGPathElement, shape: TransformShapeId, vars: MorphVars = {}) {
  const { duration = TRANSFORM_MORPH_TIMING.duration, ease = TRANSFORM_MORPH_TIMING.ease, shapeIndex, map } = vars;
  return gsap.to(path, {
    morphSVG: {
      shape: TRANSFORM_SHAPES[shape],
      ...(shapeIndex !== undefined ? { shapeIndex } : {}),
      ...(map ? { map } : {}),
    },
    duration,
    ease,
  });
}

/** Put `path` back to an original shape. Morphing rewrites `d`, so cleanup must restore it. */
export function resetShape(path: SVGPathElement | null, shape: TransformShapeId) {
  if (!path) return;
  gsap.killTweensOf(path);
  path.setAttribute("d", TRANSFORM_SHAPES[shape]);
}
