"use client";

import type { LabExperiment } from "@/lib/content/lab";
import ExperimentDemo from "./ExperimentDemo";
import { pad, type LabStudy } from "./labStudy";

const stageClass: Record<LabExperiment["stage"], string> = {
  wide: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]",
  square: "aspect-square",
  // Figure plus controls: natural height on small screens (advanced controls
  // fold away), a fixed proportion on desktop where the controls sit beside it.
  panel: "min-h-[520px] lg:min-h-[640px]",
};

interface LabStageProps {
  id: string;
  studies: LabStudy[];
  shownIndex: number;
  requestedIndex: number;
  visited: number[];
  frameRef: React.RefObject<HTMLDivElement | null>;
  slotsRef: React.RefObject<HTMLDivElement | null>;
  shutterRef: React.RefObject<HTMLDivElement | null>;
  labels: { study: string; live: string; region: string };
  /** Pinned Lab: the stage fills the height it is given; demos fit inside. */
  fill?: boolean;
  /** Settings panel slot for the shown study's advanced controls. */
  settingsTarget?: HTMLElement | null;
}

/**
 * The shared stage. Visited studies stay mounted (keep-alive) so their
 * parameters survive; only the shown one is visible, and it alone is active.
 */
export default function LabStage({
  id,
  studies,
  shownIndex,
  requestedIndex,
  visited,
  frameRef,
  slotsRef,
  shutterRef,
  labels,
  fill = false,
  settingsTarget = null,
}: LabStageProps) {
  const shown = studies[shownIndex];

  return (
    <div className={`flex flex-col gap-3 ${fill ? "flex-1 min-h-0" : ""}`}>
      <div className={`${fill ? "hidden lg:flex" : "flex"} items-baseline justify-between gap-4 font-space text-space-p-small uppercase tracking-[0.2em]`}>
        <p className="overflow-hidden min-w-0">
          <span data-lab-reveal className="inline-block text-highlights">
            {labels.study}
            {shown.category && (
              <span className="hidden sm:inline normal-case tracking-[0.1em] text-neutral/55"> · {shown.category}</span>
            )}
          </span>
        </p>
        <p className="shrink-0 flex items-center gap-2 text-primary">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
          {labels.live}
        </p>
      </div>

      <div
        ref={frameRef}
        id={id}
        role="region"
        aria-label={labels.region}
        className={`relative overflow-hidden border border-neutral/15 ${fill ? "flex-1 min-h-0" : ""}`}
      >
        <div ref={slotsRef} className={fill ? "h-full" : undefined}>
          {studies.map((study, i) =>
            visited.includes(i) ? (
              <div
                key={study.slug}
                data-slot={i}
                hidden={i !== shownIndex}
                inert={i !== shownIndex}
                className={`relative ${fill ? "h-full" : stageClass[study.stage]}`}
              >
                <ExperimentDemo
                  slug={study.slug}
                  active={i === shownIndex}
                  fit={fill}
                  settingsTarget={i === shownIndex ? settingsTarget : null}
                />
              </div>
            ) : null
          )}
        </div>

        <div
          ref={shutterRef}
          aria-hidden="true"
          style={{ transform: "scaleY(0)" }}
          className="absolute inset-0 z-10 grid place-items-center bg-primary pointer-events-none"
        >
          <span className="font-league font-black leading-none tracking-[-0.04em] text-secondary text-[clamp(4.5rem,14vw,10rem)]">
            {pad(requestedIndex + 1)}
          </span>
        </div>
      </div>
    </div>
  );
}
