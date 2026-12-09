/**
 * Radial geometry: pure, framework-free helpers for circular layouts.
 *
 *   θᵢ = θ₀ + 2πi / n
 *   xᵢ = cx + R·cos(θᵢ)
 *   yᵢ = cy + R·sin(θᵢ)
 *
 * Angles are in radians, measured clockwise from the positive x axis
 * (screen coordinates: y grows downward).
 */

export const TAU = Math.PI * 2;

export interface Point {
  x: number;
  y: number;
}

export interface RadialPoint extends Point {
  index: number;
  theta: number;
}

export interface RadialLayoutOptions {
  cx: number;
  cy: number;
  r: number;
  theta0?: number;
}

/** Angular separation between n evenly spaced elements. */
export function angularStep(n: number): number {
  return n > 0 ? TAU / n : 0;
}

/** Angle of element i among n, starting at theta0. */
export function angleAt(i: number, n: number, theta0 = 0): number {
  return theta0 + i * angularStep(n);
}

export function polarToCartesian(cx: number, cy: number, r: number, theta: number): Point {
  return { x: cx + r * Math.cos(theta), y: cy + r * Math.sin(theta) };
}

/** Positions of n elements evenly distributed around a circle. */
export function radialLayout(n: number, { cx, cy, r, theta0 = 0 }: RadialLayoutOptions): RadialPoint[] {
  return Array.from({ length: n }, (_, index) => {
    const theta = angleAt(index, n, theta0);
    return { index, theta, ...polarToCartesian(cx, cy, r, theta) };
  });
}

/** Rotation that keeps an element's "up" pointing away from the center. */
export function tangentRotation(theta: number): number {
  return theta + Math.PI / 2;
}

/** Index wrapped into [0, n). Works for negative values. */
export function wrapIndex(i: number, n: number): number {
  return ((i % n) + n) % n;
}

/**
 * Signed number of steps to go from index `from` to index `to` along the
 * shortest way around a ring of n elements. Ties resolve forward.
 */
export function shortestStepDelta(from: number, to: number, n: number): number {
  const forward = wrapIndex(to - from, n);
  return forward > n / 2 ? forward - n : forward;
}

export function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** Angle wrapped into [0, 2π). */
export function normalizeAngle(theta: number): number {
  return ((theta % TAU) + TAU) % TAU;
}
