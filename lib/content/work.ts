/**
 * Selected Work registry. Framework-independent: structure, order and
 * publication state only. All copy lives in messages/<locale>.json under
 * `work.projects.<slug>`.
 *
 * Three independent publication states:
 * - `listing`    → whether the project appears in Selected Work.
 * - `caseStudy`  → whether /work/<slug> exists. Links are only rendered when "published".
 * - `media[].status` → each asset is shown only when "published".
 */

export type PublicationStatus = "published" | "draft";

/**
 * screenshot / diagram → image (src, width, height required)
 * video → muted looping video (src, width, height required)
 * code → snippet text from messages (`media.<id>.code`), never proprietary source
 */
export type MediaKind = "screenshot" | "diagram" | "video" | "code";

export interface WorkMedia {
  id: string;
  kind: MediaKind;
  status: PublicationStatus;
  /** Public path (images/video) — required for screenshot, diagram and video. */
  src?: string;
  width?: number;
  height?: number;
  /** Chapter the asset belongs to. Alt/caption live in `work.projects.<slug>.media.<id>`. */
  chapter: ChapterId;
  /** Layout hint for the editorial composition. */
  span?: "full" | "wide" | "narrow";
  /** Also shown in the Selected Work preview (first one wins). */
  preview?: boolean;
}

export type ChapterId = "one" | "two" | "three";

export interface WorkEntry {
  slug: string;
  /**
   * Editorial surface of the featured block:
   * "light" → background surface, red accents; "dark" → secondary surface, highlight accents.
   */
  surface: "light" | "dark";
  tier: "featured" | "previous";
  listing: PublicationStatus;
  caseStudy: PublicationStatus | "none";
  chapters: ChapterId[];
  stack: string[];
  media: WorkMedia[];
}

export const workEntries: WorkEntry[] = [
  {
    slug: "multitravel",
    surface: "light",
    tier: "featured",
    listing: "published",
    caseStudy: "published",
    chapters: ["one", "two", "three"],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
      "AWS",
      "Claude Code",
      "GTM / sGTM",
      "GA4",
    ],
    // No approved assets yet. Add entries with status "draft" until reviewed.
    media: [],
  },
  {
    slug: "iagenda",
    surface: "dark",
    tier: "featured",
    listing: "published",
    caseStudy: "published",
    chapters: ["one", "two", "three"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "FastAPI",
      "SurrealDB",
      "Gemini",
    ],
    media: [],
  },
  {
    slug: "dux",
    surface: "light",
    tier: "previous",
    listing: "published",
    caseStudy: "none",
    chapters: [],
    stack: [],
    media: [],
  },
  {
    slug: "mercadolibre",
    surface: "light",
    tier: "previous",
    listing: "published",
    caseStudy: "none",
    chapters: [],
    stack: [],
    media: [],
  },
];

export const listedWork = () => workEntries.filter((w) => w.listing === "published");

export const featuredWork = () => listedWork().filter((w) => w.tier === "featured");

export const previousWork = () => listedWork().filter((w) => w.tier === "previous");

export const publishedCaseStudies = () =>
  workEntries.filter((w) => w.listing === "published" && w.caseStudy === "published");

export const getCaseStudy = (slug: string) =>
  publishedCaseStudies().find((w) => w.slug === slug);

const isRenderable = (m: WorkMedia) =>
  m.kind === "code" || Boolean(m.src && m.width && m.height);

export const publishedMedia = (entry: WorkEntry, chapter: ChapterId) =>
  entry.media.filter(
    (m) => m.status === "published" && m.chapter === chapter && isRenderable(m)
  );

export const previewMedia = (entry: WorkEntry) =>
  entry.media.find((m) => m.preview && m.status === "published" && isRenderable(m) && m.kind !== "code");
