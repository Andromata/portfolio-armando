"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { TAU, angularStep, polarToCartesian, toDegrees, toRadians } from "@/lib/geometry/radial";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface RadialGeometryLabels {
  radius: string;
  count: string;
  rotation: string;
  duration: string;
  easing: string;
  guides: string;
  play: string;
  pause: string;
  reset: string;
  model: string;
  live: string;
  controls: string;
  moreControls: string;
  lessControls: string;
  /** Accessible summary; receives {n}, {r}, {deg}. */
  figure: (values: { n: number; r: number; deg: number }) => string;
}

const SIZE = 1000;
const C = SIZE / 2;
const MAX_N = 12;
const EASES = ["none", "sine.inOut", "power2.inOut", "expo.inOut", "back.out(1.7)", "elastic.out(1, 0.4)"] as const;

const DEFAULTS = { radius: 300, n: 6, rotation: 0, duration: 1.2, ease: "power2.inOut", guides: true };

const fmt = (v: number, digits = 1) => v.toFixed(digits);

function arcPath(cx: number, cy: number, r: number, from: number, to: number) {
  const a = polarToCartesian(cx, cy, r, from);
  const b = polarToCartesian(cx, cy, r, to);
  const sweep = to - from;
  const large = Math.abs(sweep) > Math.PI ? 1 : 0;
  const dir = sweep >= 0 ? 1 : 0;
  return `M${a.x} ${a.y} A${r} ${r} 0 ${large} ${dir} ${b.x} ${b.y}`;
}

/**
 * The Geometry of Motion: elements placed parametrically on a circle,
 * θᵢ = θ₀ + 2πi/n, interpolated between angular states with GSAP.
 *
 * React owns the controls; the figure is drawn imperatively from a single
 * animated proxy { theta0, r, spacing }, so tweens never re-render React.
 */
export default function RadialGeometry({
  labels,
  active = true,
  fit = false,
  settingsTarget = null,
}: {
  labels: RadialGeometryLabels;
  /** False while the Lab parks this study off stage: playback is held, not lost. */
  active?: boolean;
  /** Fill the stage height (pinned Lab) instead of keeping a square figure. */
  fit?: boolean;
  /** When set, rotation, timing, guides and the model render there (Settings). */
  settingsTarget?: HTMLElement | null;
}) {
  const reduced = usePrefersReducedMotion();
  const uid = useId();

  const [radius, setRadius] = useState(DEFAULTS.radius);
  const [n, setN] = useState(DEFAULTS.n);
  const [rotation, setRotation] = useState(DEFAULTS.rotation);
  const [duration, setDuration] = useState(DEFAULTS.duration);
  const [ease, setEase] = useState<string>(DEFAULTS.ease);
  const [guides, setGuides] = useState(DEFAULTS.guides);
  const [playing, setPlaying] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const proxy = useRef({ theta0: 0, r: DEFAULTS.radius, spacing: angularStep(DEFAULTS.n), visible: DEFAULTS.n });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  // Timing settings are read when a tween starts; changing them must not restart anything.
  const timingRef = useRef({ duration: DEFAULTS.duration, ease: DEFAULTS.ease as string, reduced: false });

  const circleRef = useRef<SVGCircleElement>(null);
  const polygonRef = useRef<SVGPolygonElement>(null);
  const thetaArcRef = useRef<SVGPathElement>(null);
  const stepArcRef = useRef<SVGPathElement>(null);
  const vectorRefs = useRef<(SVGLineElement | null)[]>([]);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);
  const readoutRefs = useRef<Record<string, HTMLElement | null>>({});

  /** Draw the figure from the proxy. Attribute writes only. */
  const draw = useCallback(() => {
    const { theta0, r, spacing, visible } = proxy.current;
    const pts: string[] = [];
    for (let i = 0; i < MAX_N; i++) {
      const on = i < visible;
      const theta = theta0 + i * spacing;
      const p = polarToCartesian(C, C, r, theta);
      const dot = dotRefs.current[i];
      const vec = vectorRefs.current[i];
      if (dot) {
        dot.setAttribute("transform", `translate(${p.x} ${p.y})`);
        dot.style.opacity = on ? "1" : "0";
      }
      if (vec) {
        vec.setAttribute("x2", String(p.x));
        vec.setAttribute("y2", String(p.y));
        vec.style.opacity = on ? "1" : "0";
      }
      if (on) pts.push(`${p.x},${p.y}`);
    }
    circleRef.current?.setAttribute("r", String(r));
    polygonRef.current?.setAttribute("points", pts.join(" "));
    thetaArcRef.current?.setAttribute("d", arcPath(C, C, Math.min(90, r * 0.3), 0, theta0 % TAU));
    stepArcRef.current?.setAttribute("d", arcPath(C, C, r * 0.55, theta0, theta0 + spacing));

    const p0 = polarToCartesian(C, C, r, theta0);
    const deg0 = toDegrees(theta0);
    const out = readoutRefs.current;
    if (out.theta) out.theta.textContent = `${fmt(((deg0 % 360) + 360) % 360)}°`;
    if (out.step) out.step.textContent = `${fmt(toDegrees(spacing))}°`;
    if (out.x) out.x.textContent = `${C} + ${fmt(r, 0)}·cos(${fmt(deg0)}°) = ${fmt(p0.x)}`;
    if (out.y) out.y.textContent = `${C} + ${fmt(r, 0)}·sin(${fmt(deg0)}°) = ${fmt(p0.y)}`;
  }, []);

  useGSAP(
    () => {
      draw();
      const theta = proxy.current;
      return () => gsap.killTweensOf(theta);
    },
    { scope: rootRef }
  );

  useEffect(() => {
    timingRef.current = { duration, ease, reduced };
  }, [duration, ease, reduced]);

  // Off stage nothing runs; back on stage, playback continues only if it was playing.
  useEffect(() => {
    if (active) {
      tweenRef.current?.resume();
      if (playing) loopRef.current?.resume();
    } else {
      tweenRef.current?.pause();
      loopRef.current?.pause();
    }
  }, [active, playing]);

  /** Interpolate the proxy to the state described by the controls. */
  const animateTo = useCallback(
    (target: { radius: number; n: number; rotation: number }, opts?: { duration?: number; ease?: string }) => {
      loopRef.current?.kill();
      loopRef.current = null;
      setPlaying(false);
      const p = proxy.current;
      // Wrap the current angle into one turn (playback may have added several),
      // then interpolate the angle value itself: 0° → 360° is a visible full turn.
      const current = ((p.theta0 % TAU) + TAU) % TAU;
      p.theta0 = current;
      p.visible = Math.max(p.visible, target.n);
      const vars = {
        theta0: toRadians(target.rotation),
        r: target.radius,
        spacing: angularStep(target.n),
      };
      tweenRef.current?.kill();
      const timing = timingRef.current;
      const d = timing.reduced ? 0 : (opts?.duration ?? timing.duration);
      if (d === 0) {
        Object.assign(p, vars, { visible: target.n });
        draw();
        return;
      }
      tweenRef.current = gsap.to(p, {
        ...vars,
        duration: d,
        ease: opts?.ease ?? timing.ease,
        onUpdate: draw,
        onComplete: () => {
          p.visible = target.n;
          draw();
        },
      });
    },
    [draw]
  );

  // Geometry controls → figure (from the event, not an effect, so each input is one tween).
  const update = (next: Partial<{ radius: number; n: number; rotation: number }>) => {
    const target = { radius, n, rotation, ...next };
    if (next.radius !== undefined) setRadius(next.radius);
    if (next.n !== undefined) setN(next.n);
    if (next.rotation !== undefined) setRotation(next.rotation);
    animateTo(target);
  };

  const togglePlay = () => {
    if (reduced) return;
    if (playing) {
      loopRef.current?.pause();
      setPlaying(false);
      return;
    }
    tweenRef.current?.kill();
    if (loopRef.current) {
      loopRef.current.resume();
    } else {
      loopRef.current = gsap.to(proxy.current, {
        theta0: `+=${TAU}`,
        duration: Math.max(2, timingRef.current.duration * 5),
        ease: "none",
        repeat: -1,
        onUpdate: draw,
      });
    }
    setPlaying(true);
  };

  const reset = () => {
    setRadius(DEFAULTS.radius);
    setN(DEFAULTS.n);
    setRotation(DEFAULTS.rotation);
    setDuration(DEFAULTS.duration);
    setEase(DEFAULTS.ease);
    setGuides(DEFAULTS.guides);
    loopRef.current?.kill();
    loopRef.current = null;
    animateTo(DEFAULTS, { duration: DEFAULTS.duration, ease: DEFAULTS.ease });
  };

  const id = (name: string) => `${uid}-${name}`;
  const field = "flex flex-col gap-1";
  const labelClass = "flex justify-between font-space text-space-p-small text-neutral/80";
  const button =
    "flex-[1_1_8rem] font-space text-space-p-small uppercase tracking-[0.15em] border border-neutral/30 px-3 py-2 hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

  const portal = !!settingsTarget;
  const resetButton = (
    <button type="button" onClick={reset} className={button}>
      {labels.reset}
    </button>
  );

  // The model readout moves between stage and Settings: redraw it where it now lives.
  useEffect(() => {
    draw();
  }, [portal, draw]);

  const radiusField = (
    <div className={field}>
      <label htmlFor={id("r")} className={labelClass}>
        {labels.radius} <output htmlFor={id("r")} className="tabular-nums">{radius}</output>
      </label>
      <input id={id("r")} type="range" min={80} max={440} step={5} value={radius} onChange={(e) => update({ radius: Number(e.target.value) })} className="accent-primary" />
    </div>
  );
  const countField = (
    <div className={field}>
      <label htmlFor={id("n")} className={labelClass}>
        {labels.count} <output htmlFor={id("n")} className="tabular-nums">{n}</output>
      </label>
      <input id={id("n")} type="range" min={3} max={MAX_N} step={1} value={n} onChange={(e) => update({ n: Number(e.target.value) })} className="accent-primary" />
    </div>
  );
  const rotationField = (
    <div className={field}>
      <label htmlFor={id("rot")} className={labelClass}>
        {labels.rotation} <output htmlFor={id("rot")} className="tabular-nums">{rotation}°</output>
      </label>
      <input id={id("rot")} type="range" min={0} max={360} step={5} value={rotation} onChange={(e) => update({ rotation: Number(e.target.value) })} className="accent-primary" />
    </div>
  );
  const advancedFields = (
    <>
      <div className={field}>
        <label htmlFor={id("dur")} className={labelClass}>
          {labels.duration} <output htmlFor={id("dur")} className="tabular-nums">{duration.toFixed(1)}s</output>
        </label>
        <input id={id("dur")} type="range" min={0.2} max={3} step={0.1} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="accent-primary" disabled={reduced} />
      </div>
      <div className={field}>
        <label htmlFor={id("ease")} className={labelClass}>
          {labels.easing}
        </label>
        <select
          id={id("ease")}
          value={ease}
          onChange={(e) => setEase(e.target.value)}
          disabled={reduced}
          className="bg-secondary border border-neutral/30 font-mono text-[0.8rem] px-2 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {EASES.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </div>
      <label className="flex items-center gap-2 font-space text-space-p-small text-neutral/80 self-end lg:self-auto">
        <input type="checkbox" checked={guides} onChange={(e) => setGuides(e.target.checked)} className="accent-primary w-4 h-4" />
        {labels.guides}
      </label>
    </>
  );
  const model = (
    <div className="font-space text-space-p-small text-neutral/85 flex flex-col gap-1">
      <p className="uppercase tracking-[0.15em] text-highlights">{labels.model}</p>
      <p className="font-mono text-[0.8rem] leading-relaxed">
        <var>θ</var>
        <sub>i</sub> = <var>θ</var>
        <sub>0</sub> + 2π<var>i</var> / <var>n</var>
        <br />
        <var>x</var>
        <sub>i</sub> = <var>c</var>
        <sub>x</sub> + <var>R</var>·cos <var>θ</var>
        <sub>i</sub>
        <br />
        <var>y</var>
        <sub>i</sub> = <var>c</var>
        <sub>y</sub> + <var>R</var>·sin <var>θ</var>
        <sub>i</sub>
      </p>
      <p className="uppercase tracking-[0.15em] text-highlights mt-2">{labels.live}</p>
      <p className="font-mono text-[0.75rem] leading-relaxed tabular-nums">
        θ₀ = <span ref={(el) => { readoutRefs.current.theta = el; }} /> · Δθ ={" "}
        <span ref={(el) => { readoutRefs.current.step = el; }} />
        <br />
        x₀ = <span ref={(el) => { readoutRefs.current.x = el; }} />
        <br />
        y₀ = <span ref={(el) => { readoutRefs.current.y = el; }} />
      </p>
    </div>
  );

  return (
    <div ref={rootRef} className="flex flex-col lg:flex-row w-full h-full">
      <figure
        className={`relative flex-1 min-h-0 m-0 flex items-center justify-center ${
          fit ? "p-2 sm:p-4" : "aspect-square max-h-[560px] lg:max-h-none lg:aspect-auto p-4"
        }`}
      >
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="w-full h-full max-h-full"
          role="img"
          aria-label={labels.figure({ n, r: radius, deg: rotation })}
        >
          {/* Guides */}
          <g className={`transition-opacity duration-300 ${guides ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
            <line x1={0} y1={C} x2={SIZE} y2={C} className="stroke-neutral/15" strokeWidth={1} />
            <line x1={C} y1={0} x2={C} y2={SIZE} className="stroke-neutral/15" strokeWidth={1} />
            <circle ref={circleRef} cx={C} cy={C} r={DEFAULTS.radius} fill="none" className="stroke-neutral/40" strokeWidth={1.5} strokeDasharray="4 8" />
            {Array.from({ length: MAX_N }, (_, i) => (
              <line
                key={i}
                ref={(el) => {
                  vectorRefs.current[i] = el;
                }}
                x1={C}
                y1={C}
                x2={C}
                y2={C}
                className="stroke-neutral/35"
                strokeWidth={1.25}
              />
            ))}
            <path ref={thetaArcRef} fill="none" className="stroke-highlights" strokeWidth={2} />
            <path ref={stepArcRef} fill="none" className="stroke-primary" strokeWidth={2} strokeDasharray="2 6" />
            <text x={C + 100} y={C - 12} className="fill-highlights font-space" fontSize={26}>
              θ₀
            </text>
          </g>

          {/* Relationships between elements */}
          <polygon ref={polygonRef} fill="none" className="stroke-neutral/60" strokeWidth={1.5} aria-hidden="true" />

          {/* Center */}
          <circle cx={C} cy={C} r={7} className="fill-primary" aria-hidden="true" />

          {/* Elements */}
          {Array.from({ length: MAX_N }, (_, i) => (
            <g
              key={i}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              aria-hidden="true"
            >
              <circle r={i === 0 ? 22 : 16} className={i === 0 ? "fill-primary" : "fill-neutral"} />
              <text y={6} textAnchor="middle" fontSize={16} className={`font-space ${i === 0 ? "fill-neutral" : "fill-secondary"}`}>
                {i}
              </text>
            </g>
          ))}
        </svg>
      </figure>

      <div
        className={`lg:w-[300px] shrink-0 border-t lg:border-t-0 lg:border-l border-neutral/15 flex flex-col ${
          portal ? "p-3 sm:p-4 lg:p-5 gap-3" : "p-4 sm:p-5 gap-4"
        }`}
      >
        {!portal && (
          <div className="order-last lg:order-none border-t lg:border-t-0 border-neutral/15 pt-4 lg:pt-0">{model}</div>
        )}

        <fieldset className={`flex flex-col gap-3 min-w-0 ${portal ? "" : "lg:border-t border-neutral/15 lg:pt-4"}`}>
          <legend className="sr-only">{labels.controls}</legend>
          <div
            className={`grid gap-3 ${
              portal ? "grid-cols-2 lg:grid-cols-1" : "grid-cols-1 sm:grid-cols-3 lg:grid-cols-1"
            }`}
          >
            {radiusField}
            {countField}
            {!portal && rotationField}
          </div>

          <div className="flex flex-wrap gap-2 lg:order-last">
            <button type="button" onClick={togglePlay} aria-pressed={playing} disabled={reduced} className={button}>
              {playing ? labels.pause : labels.play}
            </button>
            {!portal && resetButton}
          </div>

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
                {advancedFields}
              </div>
            </>
          )}
        </fieldset>
      </div>

      {portal &&
        settingsTarget &&
        createPortal(
          <fieldset className="flex flex-col gap-4 min-w-0">
            <legend className="sr-only">{labels.controls}</legend>
            {rotationField}
            <div className="grid grid-cols-2 gap-3">{advancedFields}</div>
            <div className="flex">{resetButton}</div>
            <div className="border-t border-neutral/15 pt-4">{model}</div>
          </fieldset>,
          settingsTarget
        )}
    </div>
  );
}
