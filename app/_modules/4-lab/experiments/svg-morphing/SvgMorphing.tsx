"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useInView } from "@/app/hooks/useInView";
import {
  TransformArtwork,
  TRANSFORM_MORPH_TIMING,
  TRANSFORM_SHAPES,
  TRANSFORM_SHAPE_ORDER,
  TRANSFORM_TEXT_UNDER_D,
  TRANSFORM_VIEWBOX,
  morphTo,
  resetShape,
  type TransformShapeId,
} from "@/app/_modules/shared/transform-artwork";

type Mode = "composite" | "vector" | "layers";
const MODES: Mode[] = ["composite", "vector", "layers"];
const EASES = ["none", "sine.inOut", "power2.inOut", "expo.inOut", "back.inOut(1.4)"] as const;

export interface SvgMorphingLabels {
  mode: string;
  modes: Record<Mode, string>;
  figure: Record<Mode, string>;
  source: string;
  target: string;
  shapes: Record<TransformShapeId, string>;
  progress: string;
  duration: string;
  easing: string;
  guides: string;
  play: string;
  pause: string;
  reset: string;
  legend: string;
  moreControls: string;
  lessControls: string;
}

const [VB_X, VB_Y, VB_W, VB_H] = TRANSFORM_VIEWBOX.split(" ").map(Number);
const LAYER_COLORS: Record<TransformShapeId, string> = { skull: "#E63946", alien: "#A8DADC", robot: "#F1F1F1" };

/** Grid lines every 10 user units across the shared viewBox, plus bounds and origin. */
function Grid({ tone }: { tone: "light" | "dark" }) {
  const line = tone === "dark" ? "stroke-neutral/15" : "stroke-secondary/15";
  const bounds = tone === "dark" ? "stroke-neutral/50" : "stroke-secondary/50";
  const xs = Array.from({ length: Math.floor(VB_W / 10) + 1 }, (_, i) => VB_X + i * 10);
  const ys = Array.from({ length: Math.floor(VB_H / 10) + 1 }, (_, i) => VB_Y + i * 10);
  return (
    <g aria-hidden="true" className={line} strokeWidth={0.15}>
      {xs.map((x) => (
        <line key={`x${x}`} x1={x} y1={VB_Y} x2={x} y2={VB_Y + VB_H} />
      ))}
      {ys.map((y) => (
        <line key={`y${y}`} x1={VB_X} y1={y} x2={VB_X + VB_W} y2={y} />
      ))}
      <rect x={VB_X} y={VB_Y} width={VB_W} height={VB_H} fill="none" className={bounds} strokeWidth={0.3} />
      <circle cx={0} cy={0} r={0.9} className="fill-primary" />
    </g>
  );
}

/**
 * The Anatomy of Transformation: the hero's TRANSFORM artwork taken apart.
 * One paused MorphSVG tween (source → target) is scrubbed by the progress
 * control or played. Only the morphing path changes per mode.
 */
export default function SvgMorphing({
  labels,
  active = true,
  fit = false,
  settingsTarget = null,
}: {
  labels: SvgMorphingLabels;
  /** False while the Lab parks this study off stage: playback is held, not lost. */
  active?: boolean;
  /** Fill the stage height (pinned Lab) with tighter spacing. */
  fit?: boolean;
  /** When set, view, timing and guides render there (Settings panel). */
  settingsTarget?: HTMLElement | null;
}) {
  const reduced = usePrefersReducedMotion();
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<SVGPathElement | null>(null);
  const bboxRefs = useRef<Partial<Record<"source" | "target", SVGRectElement | null>>>({});
  const progressRef = useRef<HTMLInputElement>(null);
  const progressOutRef = useRef<HTMLOutputElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const inView = useInView(rootRef, { threshold: 0 });

  const [mode, setMode] = useState<Mode>("composite");
  const [source, setSource] = useState<TransformShapeId>("skull");
  const [target, setTarget] = useState<TransformShapeId>("alien");
  const [duration, setDuration] = useState<number>(TRANSFORM_MORPH_TIMING.duration);
  const [ease, setEase] = useState<string>(TRANSFORM_MORPH_TIMING.ease);
  const [guides, setGuides] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const syncProgress = useCallback((p: number) => {
    const pct = Math.round(p * 100);
    if (progressRef.current) progressRef.current.value = String(pct);
    if (progressOutRef.current) progressOutRef.current.textContent = `${pct}%`;
  }, []);

  // (Re)build the paused morph whenever the shapes, easing or the morphing element change.
  useGSAP(
    () => {
      const path = morphRef.current;
      if (!path) return;
      const keep = Number(progressRef.current?.value ?? 0) / 100;
      resetShape(path, source);
      const tween = morphTo(path, target, { duration, ease }).pause();
      tween.eventCallback("onUpdate", () => syncProgress(tween.progress()));
      tween.eventCallback("onComplete", () => setPlaying(false));
      tween.progress(keep);
      tweenRef.current = tween;

      // Bounding boxes of source and target in the shared coordinate space.
      const svg = path.ownerSVGElement;
      if (svg) {
        (["source", "target"] as const).forEach((key) => {
          const rect = bboxRefs.current[key];
          if (!rect) return;
          const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
          probe.setAttribute("d", TRANSFORM_SHAPES[key === "source" ? source : target]);
          probe.setAttribute("visibility", "hidden");
          svg.appendChild(probe);
          const b = probe.getBBox();
          probe.remove();
          rect.setAttribute("x", String(b.x));
          rect.setAttribute("y", String(b.y));
          rect.setAttribute("width", String(b.width));
          rect.setAttribute("height", String(b.height));
        });
      }

      return () => {
        tween.kill();
        tweenRef.current = null;
        resetShape(path, source);
      };
    },
    { scope: rootRef, dependencies: [mode, source, target, ease, duration], revertOnUpdate: true }
  );

  // Never animate off-screen or off stage; resume a running playback when back.
  useEffect(() => {
    const tween = tweenRef.current;
    if (!tween) return;
    if (!inView || !active) tween.pause();
    else if (playing) tween.play();
  }, [inView, active, playing]);

  const togglePlay = () => {
    const tween = tweenRef.current;
    if (!tween || reduced) return;
    if (playing) {
      tween.pause();
      setPlaying(false);
      return;
    }
    if (tween.progress() >= 1) tween.progress(0);
    tween.play();
    setPlaying(true);
  };

  const reset = () => {
    tweenRef.current?.pause().progress(0);
    syncProgress(0);
    setPlaying(false);
  };

  const scrub = (pct: number) => {
    const tween = tweenRef.current;
    if (!tween) return;
    tween.pause().progress(pct / 100);
    setPlaying(false);
  };

  const pick = (setter: (v: TransformShapeId) => void) => (value: string) => {
    setter(value as TransformShapeId);
    setPlaying(false);
  };

  const id = (name: string) => `${uid}-${name}`;
  const field = "flex flex-col gap-1";
  const labelClass = "flex justify-between font-space text-space-p-small text-neutral/80";
  const select =
    "bg-secondary border border-neutral/30 font-space text-space-p-small px-2 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
  const button =
    "flex-[1_1_8rem] font-space text-space-p-small uppercase tracking-[0.15em] border border-neutral/30 px-3 py-2 hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

  const guidesLayer = (
    <g className={`transition-opacity duration-300 ${guides ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
      <Grid tone="dark" />
      <rect
        ref={(el) => {
          bboxRefs.current.source = el;
        }}
        fill="none"
        className="stroke-highlights"
        strokeWidth={0.3}
        strokeDasharray="1 1"
      />
      <rect
        ref={(el) => {
          bboxRefs.current.target = el;
        }}
        fill="none"
        className="stroke-primary"
        strokeWidth={0.3}
        strokeDasharray="1 1"
      />
    </g>
  );

  const portal = !!settingsTarget;
  // In the compact stage only source, target and interpolation stay; playback moves to Settings.
  const playback = (
    <div className="flex flex-wrap gap-2 lg:order-last">
      <button type="button" onClick={togglePlay} aria-pressed={playing} disabled={reduced} className={button}>
        {playing ? labels.pause : labels.play}
      </button>
      <button type="button" onClick={reset} className={button}>
        {labels.reset}
      </button>
    </div>
  );
  const modeField = (
    <fieldset className="flex flex-col gap-2 min-w-0">
          <legend className="font-space text-space-p-small uppercase tracking-[0.15em] text-highlights mb-2">{labels.mode}</legend>
          <div className="flex gap-2" role="radiogroup" aria-label={labels.mode}>
            {MODES.map((m) => (
              <label
                key={m}
                className={`flex-1 text-center cursor-pointer font-space text-space-p-small border px-2 py-2 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary ${
                  mode === m ? "border-primary text-primary" : "border-neutral/30 hover:border-neutral/60"
                }`}
              >
                <input type="radio" name={id("mode")} value={m} checked={mode === m} onChange={() => setMode(m)} className="sr-only" />
                {labels.modes[m]}
              </label>
            ))}
          </div>
    </fieldset>
  );

  return (
    <div ref={rootRef} className="flex flex-col lg:flex-row w-full h-full">
      <figure
        className={`relative flex-1 min-h-0 m-0 flex items-center justify-center ${fit ? "p-2 sm:p-4" : "p-4 sm:p-8"} transition-colors ${
          mode === "composite" ? "bg-background" : "bg-secondary"
        }`}
      >
        {mode === "composite" && (
          <TransformArtwork
            key="composite"
            clipRef={(el) => {
              morphRef.current = el;
            }}
            initialShape={source}
            title={labels.figure.composite}
            className="w-full h-auto max-h-full"
          >
            {guides && <Grid tone="light" />}
          </TransformArtwork>
        )}
        {mode !== "composite" && (
          <svg
            key={mode}
            viewBox={TRANSFORM_VIEWBOX}
            className="w-full h-auto max-h-full overflow-visible"
            role="img"
            aria-label={labels.figure[mode]}
          >
            {guidesLayer}
            {mode === "layers" && (
              <g aria-hidden="true">
                <path d={TRANSFORM_TEXT_UNDER_D} fill="none" className="stroke-neutral/25" strokeWidth={0.25} />
                {TRANSFORM_SHAPE_ORDER.map((shape) => (
                  <path key={shape} d={TRANSFORM_SHAPES[shape]} fill={LAYER_COLORS[shape]} fillOpacity={0.28} />
                ))}
              </g>
            )}
            <path
              ref={(el) => {
                morphRef.current = el;
              }}
              d={TRANSFORM_SHAPES[source]}
              className={mode === "vector" ? "fill-neutral" : "fill-none stroke-neutral"}
              strokeWidth={0.4}
            />
          </svg>
        )}
      </figure>

      <div
        className={`lg:w-[300px] shrink-0 border-t lg:border-t-0 lg:border-l border-neutral/15 flex flex-col ${
          portal ? "p-3 sm:p-4 lg:p-5 gap-3" : "p-4 sm:p-5 gap-4"
        }`}
      >
        {!portal && modeField}

        <fieldset className={`flex flex-col gap-3 min-w-0 ${portal ? "" : "border-t border-neutral/15 pt-4"}`}>
          <legend className="sr-only">{labels.legend}</legend>
          <div className="grid grid-cols-2 gap-3">
            <div className={field}>
              <label htmlFor={id("src")} className={labelClass}>
                {labels.source}
              </label>
              <select id={id("src")} value={source} onChange={(e) => pick(setSource)(e.target.value)} className={select}>
                {TRANSFORM_SHAPE_ORDER.map((s) => (
                  <option key={s} value={s} disabled={s === target}>
                    {labels.shapes[s]}
                  </option>
                ))}
              </select>
            </div>
            <div className={field}>
              <label htmlFor={id("tgt")} className={labelClass}>
                {labels.target}
              </label>
              <select id={id("tgt")} value={target} onChange={(e) => pick(setTarget)(e.target.value)} className={select}>
                {TRANSFORM_SHAPE_ORDER.map((s) => (
                  <option key={s} value={s} disabled={s === source}>
                    {labels.shapes[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={field}>
            <label htmlFor={id("p")} className={labelClass}>
              {labels.progress}
              <output ref={progressOutRef} htmlFor={id("p")} className="tabular-nums">
                0%
              </output>
            </label>
            <input
              ref={progressRef}
              id={id("p")}
              type="range"
              min={0}
              max={100}
              step={1}
              defaultValue={0}
              onInput={(e) => scrub(Number((e.target as HTMLInputElement).value))}
              className="accent-primary"
            />
          </div>

          {!portal && playback}
          {!portal && (
            <>
          <button
              type="button"
              aria-expanded={showMore}
              aria-controls={id("more")}
              onClick={() => setShowMore((v) => !v)}
              className="lg:hidden self-start flex items-center gap-2 font-space text-space-p-small uppercase tracking-[0.15em] text-highlights focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span aria-hidden="true" className={`transition-transform ${showMore ? "rotate-45" : ""}`}>+</span>
              {showMore ? labels.lessControls : labels.moreControls}
            </button>
            <div id={id("more")} className={`${showMore ? "grid" : "hidden"} lg:grid grid-cols-2 lg:grid-cols-1 gap-3`}>
              <div className={field}>
                <label htmlFor={id("dur")} className={labelClass}>
                  {labels.duration} <output htmlFor={id("dur")} className="tabular-nums">{duration.toFixed(1)}s</output>
                </label>
                <input id={id("dur")} type="range" min={0.4} max={4} step={0.1} value={duration} onChange={(e) => setDuration(Number(e.target.value))} disabled={reduced} className="accent-primary" />
              </div>
              <div className={field}>
                <label htmlFor={id("ease")} className={labelClass}>
                  {labels.easing}
                </label>
                <select id={id("ease")} value={ease} onChange={(e) => setEase(e.target.value)} className={`${select} font-mono text-[0.8rem]`}>
                  {EASES.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 font-space text-space-p-small text-neutral/80">
                <input type="checkbox" checked={guides} onChange={(e) => setGuides(e.target.checked)} className="accent-primary w-4 h-4" />
                {labels.guides}
              </label>
            </div>
            </>
          )}
        </fieldset>
      </div>
      {portal &&
        settingsTarget &&
        createPortal(
          <div className="flex flex-col gap-4 min-w-0">
            {playback}
            {modeField}
            <div className="grid grid-cols-2 gap-3">
            <div className={field}>
              <label htmlFor={id("dur")} className={labelClass}>
                {labels.duration} <output htmlFor={id("dur")} className="tabular-nums">{duration.toFixed(1)}s</output>
              </label>
              <input id={id("dur")} type="range" min={0.4} max={4} step={0.1} value={duration} onChange={(e) => setDuration(Number(e.target.value))} disabled={reduced} className="accent-primary" />
            </div>
            <div className={field}>
              <label htmlFor={id("ease")} className={labelClass}>
                {labels.easing}
              </label>
              <select id={id("ease")} value={ease} onChange={(e) => setEase(e.target.value)} className={`${select} font-mono text-[0.8rem]`}>
                {EASES.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 font-space text-space-p-small text-neutral/80">
              <input type="checkbox" checked={guides} onChange={(e) => setGuides(e.target.checked)} className="accent-primary w-4 h-4" />
              {labels.guides}
            </label>
            </div>
          </div>,
          settingsTarget
        )}
    </div>
  );
}
