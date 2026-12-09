/**
 * Design Engineering Lab registry. Framework-independent: no components here.
 * Copy lives in messages/<locale>.json under `lab.experiments.<messageKey>`;
 * the live demo for each slug is mapped in app/_modules/4-lab/components/ExperimentDemo.tsx.
 *
 * Only "published" experiments render. Future studies are added here as
 * "draft" while in progress; nothing is shown for categories without entries.
 */

export type ExperimentCategory =
  | "kinetic-typography"
  | "path-motion"
  | "svg-morphing"
  | "variable-typography"
  | "spring-physics"
  | "data-visualization"
  | "agent-interfaces"
  | "design-tokens"
  | "component-interaction"
  | "procedural-graphics"
  | "radial-geometry";

export interface LabExperiment {
  slug: string;
  messageKey: string;
  category: ExperimentCategory;
  status: "published" | "draft";
  /** Reserved stage proportion, so the demo never shifts layout while loading. */
  stage: "wide" | "square" | "panel";
  /** Optional public source or write-up. Rendered only when present. */
  sourceHref?: string;
}

export const labExperiments: LabExperiment[] = [
  {
    slug: "kinetic-typography",
    messageKey: "kineticTypography",
    category: "kinetic-typography",
    status: "published",
    stage: "wide",
  },
  {
    // Restored from the unused Workflow module. Draft until reviewed visually.
    slug: "path-motion",
    messageKey: "pathMotion",
    category: "path-motion",
    status: "draft",
    stage: "wide",
  },
  {
    // Built on lib/geometry/radial.ts, the same math as the hero carousel.
    // Draft until visually and functionally validated.
    slug: "radial-geometry",
    messageKey: "radialGeometry",
    category: "radial-geometry",
    status: "draft",
    stage: "panel",
  },
  {
    // The hero's TRANSFORM artwork, taken apart. Draft until its visuals,
    // behaviour and documentation are reviewed. The Illustrator preparation
    // notes are pending: they will come from Ángel.
    slug: "svg-morphing",
    messageKey: "svgMorphing",
    category: "svg-morphing",
    status: "draft",
    stage: "panel",
  },
];

export const publishedExperiments = () => labExperiments.filter((e) => e.status === "published");

/**
 * Experiments to render. Drafts appear only for local review, when the server
 * runs with LAB_SHOW_DRAFTS=true. They are never shown by default.
 */
export const visibleExperiments = () =>
  process.env.LAB_SHOW_DRAFTS === "true" ? labExperiments : publishedExperiments();
