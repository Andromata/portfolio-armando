"use client";

import { useEffect, useId, useRef, useState } from "react";
import ProceduralPath, { type WorkflowPathRef } from "./ProceduralPath";

/** Procedural path driven by a native range input (keyboard and pointer accessible). */
export default function PathMotion({ progressLabel }: { progressLabel: string }) {
  const pathRef = useRef<WorkflowPathRef>(null);
  const [value, setValue] = useState(60);
  const inputId = useId();

  useEffect(() => {
    // The path builds its dots after mount; re-apply progress once they exist.
    const id = window.requestAnimationFrame(() => pathRef.current?.setProgress(value / 100));
    return () => window.cancelAnimationFrame(id);
  }, [value]);

  return (
    <div className="flex flex-col w-full h-full">
      <div className="relative flex-1 min-h-0">
        <ProceduralPath
          ref={pathRef}
          gradientColors={["#191A23", "#E63946", "#A8DADC"]}
          totalWidth={3000}
          totalHeight={1200}
          numSegments={10}
          seed={2026}
        />
      </div>
      <div className="flex items-center gap-4 px-4 py-3">
        <label htmlFor={inputId} className="font-space text-space-p-small whitespace-nowrap">
          {progressLabel}
        </label>
        <input
          id={inputId}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <output htmlFor={inputId} className="font-space text-space-p-small tabular-nums w-12 text-right">
          {value}%
        </output>
      </div>
    </div>
  );
}
