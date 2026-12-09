import type { LabExperiment } from "@/lib/content/lab";

/** One study as the workspace renders it: registry data plus resolved copy. Serializable. */
export interface LabStudy {
  slug: string;
  stage: LabExperiment["stage"];
  sourceHref?: string;
  title: string;
  category?: string;
  subtitle?: string;
  concept: string;
  /** Short description: the subtitle, or the concept's first sentence. */
  summary: string;
  instructions: string;
  notes: string[];
  techniques: string[];
}

/** Study numbers read as 01, 02…: editorial, fixed width. */
export const pad = (n: number) => String(n).padStart(2, "0");
