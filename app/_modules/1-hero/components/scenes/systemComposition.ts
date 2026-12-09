/**
 * SYSTEM composition data. A graphic arrangement, not a diagram: three tiers
 * expressed through rhythm, scale and overlap, held in tension by a few
 * hairlines. Coordinates are in the SVG's own units (viewBox 1200×600).
 *
 * - build: a modular grid of repeated units (some solid, some open)
 * - lead:  one red focal disc that the grid and the scale both lock onto
 * - scale: units growing along a shared baseline, inside a wide orbit
 */

export type Tier = "build" | "lead" | "scale";

export interface SystemShape {
  id: string;
  tier: Tier;
  kind: "square" | "frame" | "circle" | "ring" | "rule";
  x: number;
  y: number;
  /** Side for squares/frames, radius for circles/rings, length for rules. */
  size: number;
  /** Drawn in the primary red at rest. */
  accent?: boolean;
}

export interface SystemLink {
  from: string;
  to: string;
}

export const SYSTEM_VIEWBOX = { width: 1200, height: 600 };

const GRID = { x: 120, y: 150, step: 72, size: 58, cols: 4, rows: 4 };
// Open cells break the grid's regularity; the composition reads as made, not generated.
const OPEN = new Set(["1-1", "3-0", "2-3", "0-2"]);

const gridUnits: SystemShape[] = [];
for (let r = 0; r < GRID.rows; r++) {
  for (let c = 0; c < GRID.cols; c++) {
    gridUnits.push({
      id: `g${c}-${r}`,
      tier: "build",
      kind: OPEN.has(`${c}-${r}`) ? "frame" : "square",
      x: GRID.x + c * GRID.step,
      y: GRID.y + r * GRID.step,
      size: GRID.size,
    });
  }
}

const BASELINE = 452;
const scaleSizes = [14, 24, 42, 72, 124];
let cursor = 690;
const scaleUnits: SystemShape[] = scaleSizes.map((size, i) => {
  const unit: SystemShape = { id: `s${i}`, tier: "scale", kind: "square", x: cursor, y: BASELINE - size, size };
  cursor += size + 14;
  return unit;
});

export const SYSTEM_SHAPES: SystemShape[] = [
  // Drawn first so the grid overlaps it.
  { id: "focus", tier: "lead", kind: "circle", x: 470, y: 330, size: 132, accent: true },
  { id: "orbit", tier: "scale", kind: "ring", x: 900, y: 300, size: 232 },
  { id: "baseline", tier: "build", kind: "rule", x: 60, y: BASELINE, size: 1080 },
  ...gridUnits,
  ...scaleUnits,
  { id: "pivot", tier: "lead", kind: "circle", x: 470, y: 330, size: 7 },
];

export const SYSTEM_LINKS: SystemLink[] = [
  { from: "pivot", to: "g0-0" },
  { from: "pivot", to: "g2-1" },
  { from: "pivot", to: "s4" },
  { from: "pivot", to: "s2" },
  { from: "g3-3", to: "s0" },
];

export const SYSTEM_TIERS: Tier[] = ["build", "lead", "scale"];

/** Center point of a shape, used as a link anchor. */
export function shapeCenter(s: SystemShape): { x: number; y: number } {
  if (s.kind === "square" || s.kind === "frame") return { x: s.x + s.size / 2, y: s.y + s.size / 2 };
  if (s.kind === "rule") return { x: s.x + s.size / 2, y: s.y };
  return { x: s.x, y: s.y };
}
