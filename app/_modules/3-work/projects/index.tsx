import type { ComponentType } from "react";
import type { ChapterId } from "@/lib/content/work";
import FlightRoute from "./multitravel/FlightRoute";
import DesignToCode from "./multitravel/DesignToCode";
import HumansAgents from "./multitravel/HumansAgents";
import MeasurableProduct from "./multitravel/MeasurableProduct";

/**
 * Project-specific compositions, keyed by registry slug. Generic Work
 * components look a slug up here and fall back to their default layout when
 * a project has no entry, so each project's visuals stay isolated.
 */
export interface ProjectComposition {
  /** Animated graphic for the Selected Work preview. */
  PreviewGraphic?: ComponentType<{ label: string; className?: string }>;
  /** Case study header visual, used when the project has no published media. */
  HeaderGraphic?: ComponentType<{ label: string; className?: string }>;
  /** Interactive demonstration per chapter. Chapters without one render text and details only. */
  chapterDemos?: Partial<Record<ChapterId, ComponentType>>;
}

export const projectCompositions: Record<string, ProjectComposition> = {
  multitravel: {
    PreviewGraphic: ({ label, className }) => <FlightRoute variant="full" label={label} className={className} />,
    HeaderGraphic: ({ label, className }) => <FlightRoute variant="compact" label={label} className={className} />,
    chapterDemos: { one: DesignToCode, two: HumansAgents, three: MeasurableProduct },
  },
};
