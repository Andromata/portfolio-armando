"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DemoHeader, codeBlock } from "./ui";

/**
 * Chapter 02: two kinds of builders working inside one set of conventions.
 *
 * Shared knowledge (conventions, skills, workflows, GitFlow automation) sits
 * on a ring around the codebase; developers and Claude Code both work
 * through it. Every node is a real button; selecting one explains it and,
 * where useful, shows a conceptual example. Signals loop only while the
 * diagram is on screen. The explanations carry the content without them.
 */

type NodeKey = "human" | "claude" | "conventions" | "skills" | "workflows" | "gitflow" | "codebase";

type Kind = "builder" | "knowledge" | "codebase";
type Layout = "wide" | "tall";


/**
 * Wide composition (md and up): builders left and right of the codebase, with
 * the shared knowledge on a ring. Node positions, spokes and signal lanes are
 * all derived from these coordinates. Mobile uses a stacked composition
 * (builders → shared foundation → codebase) written directly in the JSX.
 */
const LAYOUTS: Record<
  "wide",
  {
    w: number;
    h: number;
    ring: { cx: number; cy: number; r: number };
    nodes: { key: NodeKey; x: number; y: number; kind: Kind }[];
    lanes: { id: string; d: string; stroke: boolean }[];
  }
> = {
  wide: {
    w: 800,
    h: 520,
    ring: { cx: 400, cy: 260, r: 190 },
    nodes: [
      { key: "human", x: 72, y: 260, kind: "builder" },
      { key: "claude", x: 728, y: 260, kind: "builder" },
      { key: "conventions", x: 264, y: 125, kind: "knowledge" },
      { key: "skills", x: 536, y: 125, kind: "knowledge" },
      { key: "workflows", x: 536, y: 395, kind: "knowledge" },
      { key: "gitflow", x: 264, y: 395, kind: "knowledge" },
      { key: "codebase", x: 400, y: 260, kind: "codebase" },
    ],
    lanes: [
      { id: "human", d: "M70 260 L360 260", stroke: true },
      { id: "claude", d: "M730 260 L440 260", stroke: true },
    ],
  },
};


/** Small line icons, drawn here so no icon dependency is needed. */
const ICON_PATHS: Record<NodeKey, string> = {
  human: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19c0-3 2.7-5 6-5s6 2 6 5M16 5.5a3 3 0 0 1 0 5.5M18 14.5c1.8.7 3 2.2 3 4.5",
  claude: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14",
  conventions: "M12 3l9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5",
  skills: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z",
  workflows: "M6 4v10M6 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM6 4a2 2 0 1 0 0 .01M18 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 10c0 4-4 4-8 4",
  gitflow: "M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9v1c0 3-3 4-6 4H9",
  codebase: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12L4 7.5M12 12v9",
};
function NodeIcon({ node, className = "" }: { node: NodeKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 ${className}`}>
      <path d={ICON_PATHS[node]} />
    </svg>
  );
}

const FOUNDATION: NodeKey[] = ["conventions", "skills", "workflows", "gitflow"];

/** Sanitized, generic examples written for this portfolio. Not internal material. */
const EXAMPLES: Partial<Record<NodeKey, string>> = {
  conventions: `src/
  features/<name>/   # a feature owns its UI and logic
  components/ui/     # shared primitives only
rule: features import from components/ui, never the reverse`,
  skills: `---
name: new-component
description: Build a UI component that follows the project conventions
---
1. Use design tokens. No hard-coded colors or spacing.
2. Compose from the shared component library.
3. Run the accessibility checklist before finishing.`,
  workflows: `plan → implement → review → verify
every step reads the same conventions and skills`,
  gitflow: `feature/* → pull request → develop → release/* → main
automated: branch naming · PR template · release notes`,
};


export default function HumansAgents() {
  const t = useTranslations("work.projects.multitravel.demos.humansAgents");
  const [selected, setSelected] = useState<NodeKey>("skills");
  const rootRef = useRef<HTMLDivElement>(null);
  const example = EXAMPLES[selected];

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 768px)", tall: "(max-width: 767px)" }, (ctx) => {
        const layout: Layout = ctx.conditions?.wide ? "wide" : "tall";
        const stage = root.querySelector<HTMLElement>(`[data-layout="${layout}"]`);
        if (!stage) return;
        const dots = gsap.utils.toArray<SVGCircleElement>("[data-signal]", stage);
        const tl = gsap.timeline({ repeat: -1, paused: true });
        dots.forEach((dot, i) => {
          const path = stage.querySelector<SVGPathElement>(`[data-lane="${dot.dataset.signal}"]`);
          if (!path) return;
          tl.fromTo(
            dot,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 1.6,
              ease: "power1.inOut",
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
            },
            (i % 2) * 0.35 + Math.floor(i / 2) * 1.1
          ).to(dot, { autoAlpha: 0, duration: 0.2 }, "-=0.2");
        });
        // Only run while the diagram is visible.
        const st = ScrollTrigger.create({
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
        return () => {
          st.kill();
          tl.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const nodeClass = (kind: Kind, layout: Layout, active: boolean) => {
    const base =
      `font-space ${layout === "tall" ? "text-ed-caption font-medium" : "text-ed-body-sm"} leading-tight text-center transition-colors focus-visible:outline-primary border-2 `;
    const ring = active ? "ring-2 ring-primary ring-offset-2 ring-offset-background " : "";
    if (kind === "codebase")
      return `${base}${ring}rounded-full ${layout === "tall" ? "w-[26vw] max-w-[6.5rem] aspect-square" : "w-28 h-28"} grid place-items-center bg-primary border-primary text-neutral font-medium`;
    if (kind === "builder")
      return `${base}${ring}rounded-lg px-3 py-2.5 bg-secondary border-secondary text-neutral font-medium`;
    return `${base}${ring}rounded-lg px-3 py-2.5 bg-background border-secondary text-secondary hover:bg-secondary/5`;
  };

  return (
    <div ref={rootRef} className="flex flex-col gap-6 md:gap-8">
      <DemoHeader eyebrowText={t("eyebrow")} title={t("title")} tone="light" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6">
        {/* Composition */}
        <div className="lg:col-span-8">
          {(() => {
            const L = LAYOUTS.wide;
            const center = L.nodes.find((n) => n.kind === "codebase")!;
            const knowledge = L.nodes.filter((n) => n.kind === "knowledge");
            return (
              <div data-layout="wide" className="relative hidden md:block">
                <svg viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true" className="w-full h-auto">
                  <circle cx={L.ring.cx} cy={L.ring.cy} r={L.ring.r} fill="none" className="stroke-secondary/35" strokeWidth={1.5} strokeDasharray="3 9" />
                  {/* spokes from shared knowledge into the codebase */}
                  {knowledge.map((n) => (
                    <line key={n.key} x1={n.x} y1={n.y} x2={center.x} y2={center.y} className="stroke-secondary/25" strokeWidth={1.5} />
                  ))}
                  {/* builder lanes */}
                  {L.lanes.map((l) => (
                    <path key={l.id} data-lane={l.id} d={l.d} fill="none" className="stroke-secondary" strokeWidth={2} />
                  ))}
                  {knowledge.map((n, i) => (
                    <path key={`k${i}`} data-lane={`k${i}`} d={`M${n.x} ${n.y} L${center.x} ${center.y}`} fill="none" stroke="none" />
                  ))}
                  {[...L.lanes.map((l) => l.id), ...knowledge.map((_, i) => `k${i}`)].map((lane) => (
                    <circle key={lane} data-signal={lane} r={6} className="fill-primary" style={{ opacity: 0 }} />
                  ))}
                </svg>

                <ul aria-label={t("listLabel")} className="absolute inset-0">
                  {L.nodes.map((n) => (
                    <li
                      key={n.key}
                      style={{ left: `${(n.x / L.w) * 100}%`, top: `${(n.y / L.h) * 100}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 max-w-[9.5rem]"
                    >
                      <button
                        type="button"
                        aria-pressed={selected === n.key}
                        onClick={() => setSelected(n.key)}
                        className={`${nodeClass(n.kind, "wide", selected === n.key)} ${n.kind === "codebase" ? "mx-auto" : "w-full"} min-h-[2.75rem]`}
                      >
                        {t(`nodes.${n.key}.label`)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}

          {/* Mobile: builders → shared foundation → codebase */}
          <div data-layout="tall" className="md:hidden flex flex-col items-stretch">
            <ul aria-label={t("listLabel")} className="contents">
              <li className="order-1 grid grid-cols-2 gap-3 list-none">
                {(["human", "claude"] as NodeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={selected === k}
                    onClick={() => setSelected(k)}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 border-secondary bg-secondary px-3 py-3 min-h-[3.25rem] font-space text-ed-body-sm font-medium leading-tight text-neutral transition-colors focus-visible:outline-primary ${
                      selected === k ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                    }`}
                  >
                    <NodeIcon node={k} />
                    {t(`nodes.${k}.label`)}
                  </button>
                ))}
              </li>

              <li className="order-2 list-none" aria-hidden="true">
                <svg viewBox="0 0 360 64" className="w-full h-16">
                  <path data-lane="human" d="M90 4 C90 40 170 36 180 58" fill="none" className="stroke-secondary" strokeWidth={2} />
                  <path data-lane="claude" d="M270 4 C270 40 190 36 180 58" fill="none" className="stroke-secondary" strokeWidth={2} />
                  <path d="M173 51 L180 60 L187 51" fill="none" className="stroke-secondary" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  <circle data-signal="human" r={5} className="fill-primary" style={{ opacity: 0 }} />
                  <circle data-signal="claude" r={5} className="fill-primary" style={{ opacity: 0 }} />
                </svg>
              </li>

              <li className="order-3 list-none rounded-2xl border border-secondary/20 bg-neutral/40 p-3">
                <p className="mb-2 text-center font-space text-ed-eyebrow uppercase text-secondary/60">{t("foundation")}</p>
                <div className="grid grid-cols-2 gap-2">
                  {FOUNDATION.map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={selected === k}
                      onClick={() => setSelected(k)}
                      className={`flex items-center gap-2 rounded-lg border-2 px-2.5 py-2.5 min-h-[3.25rem] text-left font-space text-ed-body-sm leading-tight transition-colors focus-visible:outline-primary ${
                        selected === k ? "border-primary bg-neutral text-secondary" : "border-secondary/30 bg-background text-secondary hover:border-secondary"
                      }`}
                    >
                      <NodeIcon node={k} className={selected === k ? "text-primary" : "text-secondary/70"} />
                      {t(`nodes.${k}.label`)}
                    </button>
                  ))}
                </div>
              </li>

              <li className="order-4 list-none" aria-hidden="true">
                <svg viewBox="0 0 360 44" className="w-full h-11">
                  <path data-lane="down" d="M180 2 L180 36" fill="none" className="stroke-secondary" strokeWidth={2} />
                  <path d="M173 30 L180 40 L187 30" fill="none" className="stroke-secondary" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  <circle data-signal="down" r={5} className="fill-primary" style={{ opacity: 0 }} />
                </svg>
              </li>

              <li className="order-5 list-none">
                <button
                  type="button"
                  aria-pressed={selected === "codebase"}
                  onClick={() => setSelected("codebase")}
                  className={`flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-4 py-3.5 font-space text-ed-body font-medium text-neutral transition-colors focus-visible:outline-primary ${
                    selected === "codebase" ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                  }`}
                >
                  <NodeIcon node="codebase" />
                  {t("nodes.codebase.label")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Explanation */}
        <div className="lg:col-span-4 flex flex-col gap-4" aria-live="polite">
          <p className="font-space text-ed-body-sm text-secondary/60">{t("hint")}</p>
          <h4 className="flex items-center gap-3 font-league text-ed-lead font-bold leading-tight">
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <NodeIcon node={selected} className="h-5 w-5" />
            </span>
            {t(`nodes.${selected}.label`)}
          </h4>
          <p className="font-space text-ed-body max-w-[44ch]">{t(`nodes.${selected}.text`)}</p>
          {example && (
            <figure className="flex flex-col gap-2">
              <figcaption className="font-space text-ed-eyebrow uppercase text-primary">{t("example")}</figcaption>
              <pre className={`${codeBlock} bg-secondary text-neutral`}>
                <code>{example}</code>
              </pre>
            </figure>
          )}
        </div>
      </div>

      <p className="font-space text-ed-body-sm text-secondary/55 max-w-[70ch]">{t("disclaimer")}</p>
    </div>
  );
}
