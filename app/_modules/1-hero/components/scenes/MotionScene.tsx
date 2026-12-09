"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

import AdobeFonts from "@/app/components/AdobeFonts";
import { useInView } from "@/app/hooks/useInView";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSceneEntrance } from "../../hooks/useSceneEntrance";
import type { SceneRenderProps } from "../HeroCarousel";

/**
 * Candidate faces for the kinetic word. "adobe" is the original implementation
 * (Adobe Fonts variable Space Grotesk, as used by the previous hero scene) and
 * stays the default until the League Spartan variable face is visually approved.
 * Compare in the browser with `?motionFont=league` / `?motionFont=adobe`.
 */
const MOTION_FONTS = {
  adobe: { family: "var(--font-space-grotesk-variable)", min: 300, max: 700 },
  league: { family: "var(--font-league-spartan-vf), var(--font-league-spartan)", min: 200, max: 900 },
} as const;
type MotionFontKey = keyof typeof MOTION_FONTS;
const DEFAULT_MOTION_FONT: MotionFontKey = "adobe";

const WORD = "MOTION";
const WEIGHT_STEP = 20;

interface MotionSceneProps extends SceneRenderProps {
  title: string;
  description: string;
}

interface CharState {
  el: HTMLElement;
  cx: number;
  cy: number;
  current: number;
  target: number;
  written: number;
}

const smoothstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** Layout offset of `el` inside `root`, ignoring transforms (walks the offsetParent chain). */
function offsetWithin(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

function resolveFont(): MotionFontKey {
  const requested = new URLSearchParams(window.location.search).get("motionFont");
  return requested && requested in MOTION_FONTS ? (requested as MotionFontKey) : DEFAULT_MOTION_FONT;
}

/**
 * MOTION: kinetic typography driven by spatial pointer influence.
 *
 * Each character reacts to its distance from the pointer: influence falls off
 * smoothly with distance and drives the variable `wght` axis plus a small
 * vertical stretch. Values are interpolated toward their targets on a single
 * GSAP ticker callback that only runs while something is still moving.
 *
 * Layout: every character sits in a fixed-width cell measured at the heaviest
 * weight, so weight changes never reflow the word and cached centers stay valid.
 */
export default function MotionScene({ isActive, title, description }: MotionSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const controlRef = useRef<{ resume: () => void; pause: () => void } | null>(null);
  const inView = useInView(rootRef, { threshold: 0 });
  const running = isActive && inView;

  useSceneEntrance(rootRef, isActive);

  useGSAP(
    () => {
      const root = rootRef.current;
      const word = wordRef.current;
      if (!root || !word) return;

      const font = MOTION_FONTS[resolveFont()];
      word.style.fontFamily = font.family;
      const rest = font.min;
      const supportsAxes = CSS.supports("font-variation-settings", '"wght" 400');
      const reduced = prefersReducedMotion();

      const split = new SplitText(word, { type: "chars", charsClass: "motion-char" });
      const chars: CharState[] = (split.chars as HTMLElement[]).map((el) => {
        el.style.display = "inline-block";
        el.style.textAlign = "center";
        el.style.transformOrigin = "50% 100%";
        return { el, cx: 0, cy: 0, current: rest, target: rest, written: -1 };
      });

      // Weight is quantized: every distinct `wght` value costs a text re-shape,
      // so steps of WEIGHT_STEP keep layout work bounded and skip no-op writes.
      // The transform carries the continuous part of the motion.
      const write = (c: CharState) => {
        const t = (c.current - rest) / (font.max - rest);
        const w = Math.round(c.current / WEIGHT_STEP) * WEIGHT_STEP;
        if (supportsAxes && w !== c.written) {
          c.written = w;
          c.el.style.fontVariationSettings = `"wght" ${w}`;
        }
        c.el.style.transform = `scaleY(${(1 + t * 0.12).toFixed(4)})`;
      };

      if (reduced) {
        const mid = Math.round((font.min + font.max) / 2);
        chars.forEach((c) => {
          c.current = c.target = mid;
          write(c);
        });
        return () => split.revert();
      }

      // ---- measurement: fixed cells + cached centers ----
      // Layout offsets (not bounding rects) so transforms from the carousel
      // rotation, the entrance tween or scaleY never skew the measurements.
      // The transformed heading may become the chars' offsetParent, so offsets
      // are accumulated up to the root.
      let rootRect = root.getBoundingClientRect();
      let radius = 120;

      const measure = () => {
        chars.forEach((c) => {
          c.el.style.contain = "";
          c.el.style.width = "";
          c.el.style.height = "";
          if (supportsAxes) c.el.style.fontVariationSettings = `"wght" ${font.max}`;
          c.written = -1;
        });
        const sizes = chars.map((c) => [c.el.offsetWidth, c.el.offsetHeight]);
        // Fixed cells + size/layout containment: a weight change relayouts only
        // the glyph inside its cell, never the line or the page.
        chars.forEach((c, i) => {
          c.el.style.width = `${sizes[i][0]}px`;
          c.el.style.height = `${sizes[i][1]}px`;
          c.el.style.contain = "size layout";
        });
        chars.forEach((c) => {
          const o = offsetWithin(c.el, root);
          c.cx = o.x + c.el.offsetWidth / 2;
          c.cy = o.y + c.el.offsetHeight / 2;
          write(c);
        });
        radius = Math.max(80, word.offsetHeight * 1.4);
        rectDirty = true;
      };

      // ---- interpolation loop (own callback only; never pauses the shared ticker) ----
      const noHover = window.matchMedia("(hover: none)").matches;
      let wave = false;
      let loopOn = false;
      let rectDirty = true;

      measure();
      const ro = new ResizeObserver(() => measure());
      ro.observe(word);
      const fonts = document.fonts;
      fonts?.addEventListener("loadingdone", measure);

      const tick = (time: number, deltaTime: number) => {
        if (wave) {
          chars.forEach((c, i) => {
            const s = 0.5 + 0.5 * Math.sin(time * 1.4 - i * 0.65);
            c.target = rest + (font.max - rest) * s * s * s;
          });
        }
        const k = 1 - Math.exp(-(deltaTime / 1000) * 10);
        let moving = false;
        chars.forEach((c) => {
          const diff = c.target - c.current;
          if (Math.abs(diff) < 0.5) {
            if (c.current !== c.target) {
              c.current = c.target;
              write(c);
            }
            return;
          }
          moving = true;
          c.current += diff * k;
          write(c);
        });
        if (!moving && !wave) stop();
      };

      const start = () => {
        if (loopOn) return;
        loopOn = true;
        gsap.ticker.add(tick);
      };
      function stop() {
        if (!loopOn) return;
        loopOn = false;
        gsap.ticker.remove(tick);
      }

      const onPointerMove = (event: PointerEvent) => {
        if (rectDirty) {
          rootRect = root.getBoundingClientRect();
          rectDirty = false;
        }
        const px = event.clientX - rootRect.left;
        const py = event.clientY - rootRect.top;
        chars.forEach((c) => {
          const d = Math.hypot(px - c.cx, py - c.cy);
          c.target = rest + (font.max - rest) * smoothstep(1 - d / radius);
        });
        wave = false;
        start();
      };
      const onPointerEnter = () => {
        rectDirty = true;
      };
      const onPointerLeave = () => {
        chars.forEach((c) => (c.target = rest));
        wave = noHover;
        start();
      };
      const onScroll = () => {
        rectDirty = true;
      };

      root.addEventListener("pointerenter", onPointerEnter);
      root.addEventListener("pointermove", onPointerMove);
      root.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("scroll", onScroll, { passive: true });

      // The scene starts/stops the loop through this when it (de)activates.
      controlRef.current = {
        resume: () => {
          rectDirty = true;
          wave = noHover;
          if (wave) start();
        },
        pause: () => {
          stop();
          wave = false;
          chars.forEach((c) => {
            c.current = c.target = rest;
            write(c);
          });
        },
      };

      return () => {
        stop();
        ro.disconnect();
        fonts?.removeEventListener("loadingdone", measure);
        root.removeEventListener("pointerenter", onPointerEnter);
        root.removeEventListener("pointermove", onPointerMove);
        root.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("scroll", onScroll);
        controlRef.current = null;
        split.revert();
      };
    },
    { scope: rootRef }
  );

  useGSAP(() => {
    const control = controlRef.current;
    if (!control) return;
    if (running) control.resume();
    else control.pause();
  }, [running]);

  return (
    <div ref={rootRef} className="relative flex flex-col h-full items-center justify-center text-center gap-3 px-6 touch-pan-y">
      <AdobeFonts />
      <p data-enter className="opacity-0 font-space text-secondary leading-tight text-[1.5rem] sm:text-[2.25rem] lg:text-[3rem]">
        {title}
      </p>
      <h2
        data-enter
        aria-label={WORD}
        className="opacity-0 text-secondary leading-[0.85] whitespace-nowrap select-none text-[clamp(3.25rem,16vw,12rem)]"
      >
        <span ref={wordRef} aria-hidden="true">
          {WORD}
        </span>
      </h2>
      <p
        data-enter
        className="opacity-0 font-space text-secondary/80 max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] text-[1rem] sm:text-[1.125rem] lg:text-[1.25rem] mt-2"
      >
        {description}
      </p>
    </div>
  );
}
