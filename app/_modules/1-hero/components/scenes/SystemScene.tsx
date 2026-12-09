"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useInView } from "@/app/hooks/useInView";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSceneEntrance } from "../../hooks/useSceneEntrance";
import type { SceneRenderProps } from "../HeroCarousel";
import {
  SYSTEM_LINKS,
  SYSTEM_SHAPES,
  SYSTEM_TIERS,
  SYSTEM_VIEWBOX,
  shapeCenter,
  type SystemShape,
  type Tier,
} from "./systemComposition";

interface SystemSceneProps extends SceneRenderProps {
  /** Labels for the three tiers, in order: build, lead, scale. */
  tiers: [string, string, string];
  description: string;
  tiersLabel: string;
}

const byId = new Map(SYSTEM_SHAPES.map((s) => [s.id, s]));

const links = SYSTEM_LINKS.map((link) => {
  const a = byId.get(link.from)!;
  const b = byId.get(link.to)!;
  const p = shapeCenter(a);
  const q = shapeCenter(b);
  return { ...link, tiers: [a.tier, b.tier] as Tier[], d: `M${p.x} ${p.y} L${q.x} ${q.y}` };
});

function Shape({ s, highlighted }: { s: SystemShape; highlighted: boolean }) {
  const common = { "data-shape": "", "data-tier": s.tier } as const;
  const red = highlighted || s.accent;
  const fill = `transition-colors duration-300 ${red ? "fill-primary" : "fill-secondary"}`;
  const stroke = `transition-colors duration-300 ${highlighted ? "stroke-primary" : "stroke-secondary"}`;
  switch (s.kind) {
    case "square":
      return <rect {...common} x={s.x} y={s.y} width={s.size} height={s.size} className={fill} />;
    case "frame":
      return (
        <rect {...common} x={s.x + 1} y={s.y + 1} width={s.size - 2} height={s.size - 2} fill="none" strokeWidth={2} className={stroke} />
      );
    case "rule":
      return <rect {...common} x={s.x} y={s.y - 1} width={s.size} height={2} className={fill} />;
    case "circle":
      return <circle {...common} cx={s.x} cy={s.y} r={s.size} className={s.id === "pivot" ? "fill-neutral" : fill} />;
    case "ring":
      return <circle {...common} cx={s.x} cy={s.y} r={s.size} fill="none" strokeWidth={1.5} className={stroke} />;
  }
}

/**
 * SYSTEM: modular parts held in relation. The three tier words are real
 * buttons: hovering or focusing one brings its part of the composition forward.
 * The graphic itself is decorative; the words and caption carry the meaning.
 */
export default function SystemScene({ isActive, tiers, description, tiersLabel }: SystemSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const signalRef = useRef<gsap.core.Tween | null>(null);
  const inView = useInView(rootRef, { threshold: 0 });
  const [focusTier, setFocusTier] = useState<Tier | null>(null);

  useSceneEntrance(rootRef, isActive);

  // Signal pulses: one looping tween, created once, running only while the
  // scene is settled and on screen. The composition itself stays visible at all
  // times so it rotates in and out with its card, fully drawn.
  useGSAP(
    () => {
      const signals = gsap.utils.toArray<SVGPathElement>("[data-signal]");
      if (prefersReducedMotion()) return;
      gsap.set(signals, { autoAlpha: 1, strokeDasharray: "48 600", strokeDashoffset: 648 });
      signalRef.current = gsap.to(signals, {
        strokeDashoffset: 0,
        duration: 2.4,
        ease: "none",
        repeat: -1,
        stagger: { each: 0.35, repeat: -1 },
        paused: true,
      });
      return () => {
        signalRef.current = null;
      };
    },
    { scope: rootRef }
  );

  useGSAP(() => {
    const signal = signalRef.current;
    if (!signal) return;
    if (isActive && inView) signal.play();
    else signal.pause();
  }, [isActive, inView]);

  const dim = (tierList: Tier[]) => focusTier !== null && !tierList.includes(focusTier);

  return (
    <div ref={rootRef} className="flex flex-col h-full items-center justify-center text-center gap-4 px-6">
      <div data-enter className="opacity-0 w-full max-w-[min(92vw,900px)]">
        <svg
          viewBox={`0 0 ${SYSTEM_VIEWBOX.width} ${SYSTEM_VIEWBOX.height}`}
          className="w-full h-auto max-h-[38vh] lg:max-h-[44vh] overflow-visible"
          aria-hidden="true"
          focusable="false"
        >
          {SYSTEM_SHAPES.map((s) => (
            <g key={s.id} className={`transition-opacity duration-300 ${dim([s.tier]) ? "opacity-15" : "opacity-100"}`}>
              <Shape s={s} highlighted={focusTier === s.tier} />
            </g>
          ))}
          <g fill="none" strokeWidth={1.25}>
            {links.map((l) => (
              <path
                key={`${l.from}-${l.to}`}
                data-link=""
                d={l.d}
                className={`stroke-secondary transition-opacity duration-300 ${dim(l.tiers) ? "opacity-15" : "opacity-70"}`}
              />
            ))}
            {links.map((l) => (
              <path
                key={`sig-${l.from}-${l.to}`}
                data-signal=""
                d={l.d}
                strokeWidth={4}
                strokeLinecap="round"
                pathLength={600}
                style={{ visibility: "hidden" }}
                className={`stroke-primary transition-opacity duration-300 ${dim(l.tiers) ? "opacity-0" : ""}`}
              />
            ))}
          </g>
        </svg>
      </div>

      <h2 data-enter className="opacity-0 m-0">
        <span className="sr-only">{tiersLabel}: </span>
        <span className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-1">
          {SYSTEM_TIERS.map((tier, i) => (
            <button
              key={tier}
              type="button"
              aria-pressed={focusTier === tier}
              onPointerEnter={() => setFocusTier(tier)}
              onPointerLeave={() => setFocusTier(null)}
              onFocus={() => setFocusTier(tier)}
              onBlur={() => setFocusTier(null)}
              onClick={() => setFocusTier((t) => (t === tier ? null : tier))}
              className={`font-league font-bold uppercase leading-none tracking-[-0.02em] text-[clamp(1.75rem,6vw,4rem)] transition-colors rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                focusTier === tier ? "text-primary" : "text-secondary"
              }`}
            >
              {tiers[i]}
            </button>
          ))}
        </span>
      </h2>

      <p data-enter className="opacity-0 font-space text-secondary/80 max-w-[300px] sm:max-w-[380px] text-[1rem] sm:text-[1.125rem]">
        {description}
      </p>
    </div>
  );
}
