"use client";

import { useId } from "react";
import { pad, type LabStudy } from "./labStudy";

interface LabSelectorProps {
  studies: LabStudy[];
  requestedIndex: number;
  stageId: string;
  onSelect: (index: number) => void;
  label: string;
  /** Pinned Lab: the label is for assistive technology only; the counter lives in the footer. */
  compact?: boolean;
  className?: string;
}

/** Mobile selector: a native select, the most robust control on touch and for assistive technology. */
export function LabSelector({
  studies,
  requestedIndex,
  stageId,
  onSelect,
  label,
  compact = false,
  className = "",
}: LabSelectorProps) {
  const id = useId();
  const single = studies.length < 2;

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div
        className={
          compact
            ? "sr-only"
            : "flex items-baseline justify-between font-space text-space-p-small uppercase tracking-[0.2em]"
        }
      >
        <label htmlFor={id} className="text-highlights">
          {label}
        </label>
        <span className="tabular-nums text-neutral/70">
          {pad(requestedIndex + 1)} / {pad(studies.length)}
        </span>
      </div>
      <div className="relative">
        <select
          id={id}
          value={requestedIndex}
          disabled={single}
          aria-controls={stageId}
          onChange={(e) => onSelect(Number(e.target.value))}
          className={`w-full appearance-none rounded-md border border-neutral/30 bg-secondary pl-4 pr-11 ${compact ? "py-2.5" : "py-3"} font-space text-space-p font-bold text-neutral disabled:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}
        >
          {studies.map((study, i) => (
            <option key={study.slug} value={i}>
              {pad(i + 1)}  {study.title}
            </option>
          ))}
        </select>
        {!single && (
          <svg
            aria-hidden="true"
            viewBox="0 0 12 8"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-3 h-2 stroke-neutral"
            fill="none"
            strokeWidth={1.5}
          >
            <path d="M1 1.5 6 6.5 11 1.5" />
          </svg>
        )}
      </div>
    </div>
  );
}

interface LabPagerProps {
  count: number;
  requestedIndex: number;
  onStep: (delta: number) => void;
  variant: "dots" | "counter";
  labels: { prev: string; next: string };
  className?: string;
}

const pagerButton =
  "flex items-center gap-2 rounded-full border border-neutral/30 px-4 py-1.5 font-space text-space-p-small text-neutral hover:border-primary hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

/** Previous / next between studies. Hidden when there is only one. */
export function LabPager({ count, requestedIndex, onStep, variant, labels, className = "" }: LabPagerProps) {
  if (count < 2) return null;
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <button type="button" onClick={() => onStep(-1)} className={pagerButton}>
        <span aria-hidden="true">←</span>
        {labels.prev}
      </button>
      {variant === "dots" ? (
        <span aria-hidden="true" className="flex items-center gap-2">
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === requestedIndex ? "w-5 bg-primary" : "w-1.5 bg-neutral/30"
              }`}
            />
          ))}
        </span>
      ) : (
        <span className="font-space text-space-p-small tabular-nums text-neutral/70">
          {pad(requestedIndex + 1)} / {pad(count)}
        </span>
      )}
      <button type="button" onClick={() => onStep(1)} className={pagerButton}>
        {labels.next}
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
