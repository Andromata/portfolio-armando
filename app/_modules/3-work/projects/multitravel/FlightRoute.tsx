"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Multitravel's graphic identity: the project number with a plane that flies
 * a dashed route through it. One geometry, two arrangements:
 *   "full"    Selected Work preview, the number leads
 *   "compact" case study header, a wide horizontal pass
 *
 * The route is two Béziers. Part A is drawn behind the number, part B in
 * front of it, so the plane visibly moves through the digits. The dashed
 * line is revealed by a mask that follows the plane's eased progress; the
 * plane itself follows the full route with MotionPath, rotating with it.
 * Original vector geometry, no external assets.
 */

interface Layout {
  viewBox: string;
  fontSize: number;
  zero: { x: number; y: number };
  one: { x: number; y: number };
  /** Route as two segments: behind the digits, then in front of them. */
  behind: string;
  front: string;
}

const LAYOUTS: Record<"full" | "compact", Layout> = {
  full: {
    viewBox: "0 0 480 320",
    fontSize: 300,
    zero: { x: 26, y: 276 },
    one: { x: 200, y: 276 },
    behind: "M14 298 C-8 200 40 66 150 62 C232 58 266 122 222 160",
    front: "M222 160 C190 200 262 232 304 172 C344 112 384 74 444 58",
  },
  compact: {
    viewBox: "0 0 560 200",
    fontSize: 190,
    zero: { x: 300, y: 178 },
    one: { x: 410, y: 178 },
    behind: "M6 150 C80 190 170 170 250 110 C300 72 350 40 410 80",
    front: "M410 80 C450 108 440 168 500 150 C530 140 548 100 552 40",
  },
};

// Server-rendered start state, so nothing flashes before the scrub takes over.
const HIDDEN = { opacity: 0, visibility: "hidden" } as const;

const PLANE_D =
  "M22 0C22-3 16-4 10-4L-2-4-14-21-20-21-14-4-20-4-25-10-29-10-25 0-29 10-25 10-20 4-14 4-20 21-14 21-2 4 10 4C16 4 22 3 22 0Z";

export default function FlightRoute({
  variant = "full",
  label,
  className = "",
}: {
  variant?: "full" | "compact";
  label: string;
  className?: string;
}) {
  const L = LAYOUTS[variant];
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const rootRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const q = <T extends Element>(sel: string) => root.querySelector<T>(sel);
      const behind = q<SVGPathElement>("[data-route-behind]");
      const front = q<SVGPathElement>("[data-route-front]");
      const maskA = q<SVGPathElement>("[data-mask-behind]");
      const maskB = q<SVGPathElement>("[data-mask-front]");
      const plane = q<SVGGElement>("[data-plane]");
      const full = q<SVGPathElement>("[data-route-full]");
      const zero = q<SVGTextElement>("[data-digit='0']");
      const one = q<SVGTextElement>("[data-digit='1']");
      if (!behind || !front || !maskA || !maskB || !plane || !full || !zero || !one) return;

      const lenA = behind.getTotalLength();
      const lenB = front.getTotalLength();
      const fracA = lenA / (lenA + lenB);

      const reduced = prefersReducedMotion();
      // Scroll-scrubbed: the flight advances or rewinds with the scroll.
      const tl = gsap.timeline({
        paused: reduced,
        scrollTrigger: reduced
          ? undefined
          : { trigger: root, start: "top 85%", end: "top 25%", scrub: 0.8, invalidateOnRefresh: true },
      });
      const flight: gsap.core.Tween = gsap.to(plane, {
        motionPath: { path: full, align: full, alignOrigin: [0.5, 0.5], autoRotate: true },
        duration: 2.6,
        ease: "power1.inOut",
        onUpdate: () => {
          // Reveal the dashes exactly up to the plane, whatever the easing.
          const r = flight.ratio;
          maskA.style.strokeDashoffset = String(1 - Math.min(1, r / fracA));
          maskB.style.strokeDashoffset = String(1 - Math.max(0, (r - fracA) / (1 - fracA)));
        },
      });
      tl.add(flight, 0)
        .fromTo(plane, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "none", immediateRender: true }, 0)
        .fromTo(zero, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.3)
        .fromTo(one, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 1.2);

      if (reduced) tl.progress(1);
    },
    { scope: rootRef }
  );

  const maskStyle = { strokeDasharray: 1, strokeDashoffset: 1 } as const;

  return (
    <svg ref={rootRef} viewBox={L.viewBox} role="img" aria-label={label} className={`w-full h-auto overflow-visible ${className}`}>
      <defs>
        <mask id={`${uid}-a`} maskUnits="userSpaceOnUse" x="-60" y="-60" width="700" height="460">
          <path data-mask-behind d={L.behind} pathLength={1} fill="none" stroke="#fff" strokeWidth={6} style={maskStyle} />
        </mask>
        <mask id={`${uid}-b`} maskUnits="userSpaceOnUse" x="-60" y="-60" width="700" height="460">
          <path data-mask-front d={L.front} pathLength={1} fill="none" stroke="#fff" strokeWidth={6} style={maskStyle} />
        </mask>
      </defs>

      {/* Behind the digits */}
      <g mask={`url(#${uid}-a)`}>
        <path
          data-route-behind
          d={L.behind}
          fill="none"
          className="stroke-secondary"
          strokeWidth={2}
          strokeDasharray="7 9"
          strokeLinecap="round"
        />
      </g>

      <g className="font-league font-black fill-primary" fontSize={L.fontSize} style={{ letterSpacing: "-0.05em" }}>
        <text data-digit="0" x={L.zero.x} y={L.zero.y} style={HIDDEN}>0</text>
        <text data-digit="1" x={L.one.x} y={L.one.y} style={HIDDEN}>1</text>
      </g>

      {/* In front of the digits */}
      <g mask={`url(#${uid}-b)`}>
        <path
          data-route-front
          d={L.front}
          fill="none"
          className="stroke-secondary"
          strokeWidth={2}
          strokeDasharray="7 9"
          strokeLinecap="round"
        />
      </g>

      {/* The full route, only to guide the plane */}
      <path data-route-full d={`${L.behind} ${L.front.replace(/^M[^C]*/, "")}`} fill="none" stroke="none" />

      <g data-plane className="fill-secondary" style={{ opacity: 0, visibility: "hidden", transform: variant === "full" ? "translate(444px, 58px) rotate(-38deg)" : "translate(552px, 40px) rotate(-85deg)" }}>
        <path d={PLANE_D} transform="scale(1.05)" />
      </g>
    </svg>
  );
}
