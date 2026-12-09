"use client";

import { useRef } from "react";
import { preloadDemo } from "./ExperimentDemo";
import { pad, type LabStudy } from "./labStudy";

interface LabIndexProps {
  studies: LabStudy[];
  requestedIndex: number;
  stageId: string;
  onSelect: (index: number) => void;
  labels: { index: string; indexLabel: string };
  /** Tighter rows for the pinned Lab, where the index shares the column with the study info. */
  dense?: boolean;
  className?: string;
}

/**
 * Desktop index of studies. Buttons select; Arrow keys, Home and End move
 * focus between rows without switching, so reading the index never triggers
 * a transition.
 */
export default function LabIndex({
  studies,
  requestedIndex,
  stageId,
  onSelect,
  labels,
  dense = false,
  className = "",
}: LabIndexProps) {
  const listRef = useRef<HTMLOListElement>(null);

  const onKeyDown = (e: React.KeyboardEvent<HTMLOListElement>) => {
    const buttons = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    const target =
      e.key === "ArrowDown" ? current + 1
      : e.key === "ArrowUp" ? current - 1
      : e.key === "Home" ? 0
      : e.key === "End" ? buttons.length - 1
      : null;
    if (target === null) return;
    e.preventDefault();
    buttons[(target + buttons.length) % buttons.length]?.focus();
  };

  return (
    <nav aria-label={labels.indexLabel} className={className}>
      <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-highlights pb-3">
        {labels.index} / {pad(studies.length)}
      </p>
      <ol ref={listRef} onKeyDown={onKeyDown} className="border-t border-neutral/15">
        {studies.map((study, i) => {
          const active = i === requestedIndex;
          return (
            <li key={study.slug} className={`border-b border-neutral/15 ${dense ? "py-1" : "py-1.5"}`}>
              <button
                type="button"
                aria-controls={stageId}
                aria-current={active ? "true" : undefined}
                onClick={() => onSelect(i)}
                onPointerEnter={() => void preloadDemo(study.slug)}
                onFocus={() => void preloadDemo(study.slug)}
                className={`group w-full text-left flex gap-3 rounded-md px-3 ${dense ? "py-2" : "py-3"} transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  active ? "bg-neutral/[0.07]" : "hover:bg-neutral/[0.04]"
                }`}
              >
                <span
                  className={`font-space text-space-p-small tabular-nums pt-0.5 transition-colors ${
                    active ? "text-primary" : "text-neutral/45 group-hover:text-neutral/70"
                  }`}
                >
                  {pad(i + 1)}
                </span>
                <span className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className={`font-space text-space-p transition-colors ${
                      active ? "text-neutral font-bold" : "text-neutral/70 group-hover:text-neutral"
                    }`}
                  >
                    {study.title}
                  </span>
                  {active && study.category && !dense && (
                    <span className="font-space text-space-p-small text-highlights">{study.category}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
