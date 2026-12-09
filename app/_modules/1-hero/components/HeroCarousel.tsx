"use client";

import { useRef, useState, useCallback, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import {
  angleAt,
  angularStep,
  polarToCartesian,
  shortestStepDelta,
  tangentRotation,
  toDegrees,
  wrapIndex,
} from "@/lib/geometry/radial";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { getCarouselRadius } from "../helpers/carouselRadius";

/* =========================================================
   Motion feel

   heroSpin: a button/keyboard turn. Eases in, overshoots the target by ~4%
   around 70% of the way, then settles back: a small, organic bounce.
   heroRelease: a turn that continues a finger. Starts fast (the wheel is
   already moving), overshoots a little less, settles.
========================================================= */

gsap.registerPlugin(CustomEase);
const SPIN_EASE = CustomEase.create("heroSpin", "M0,0 C0.3,0 0.4,1.06 0.7,1.04 0.85,1.03 0.9,1 1,1");
const RELEASE_EASE = CustomEase.create("heroRelease", "M0,0 C0.15,0.5 0.35,1.05 0.6,1.035 0.8,1.023 0.88,1 1,1");
const RELEASE_DURATION = 0.7;

/** Horizontal travel (px) before a touch becomes a drag instead of a tap or a scroll. */
const DRAG_SLOP = 8;
/** Fraction of a step a drag must cover to commit to the next scene on release. */
const COMMIT_FRACTION = 0.3;
/** Flick speed (px/ms) that commits even a short drag. */
const FLICK_VELOCITY = 0.35;

interface DragState {
  id: number;
  x0: number;
  y0: number;
  theta0: number;
  locked: boolean;
  lastX: number;
  lastT: number;
  vx: number;
}

/* =========================================================
   Types
========================================================= */

export interface SceneRenderProps {
  /** True once the carousel has settled on this scene (never during rotation). */
  isActive: boolean;
}

export interface CarouselScene {
  id: string;
  /** Short visible name, used by the scene index (e.g. "FORM"). */
  label: string;
  render: (props: SceneRenderProps) => ReactNode;
}

export interface HeroCarouselLabels {
  region: string;
  prev: string;
  next: string;
  index: string;
  announce: (position: number, total: number, label: string) => string;
}

export interface HeroCarouselProps {
  scenes: CarouselScene[];
  labels: HeroCarouselLabels;
  /** Rotation duration in seconds. */
  duration?: number;
}

/* =========================================================
   Component

   Navigation state has two layers:
   - stepRef / requestedIndex: what the user asked for. Updated immediately on
     every input, so rapid clicks accumulate correctly and the target angle is
     always derived from it.
   - settledIndex: the scene the wheel has actually come to rest on. Scene
     entrances, inert/aria-hidden and the live announcement key off it.
   While rotating, every scene is inert.
========================================================= */

export default function HeroCarousel({ scenes, labels, duration = 1 }: HeroCarouselProps) {
  const total = scenes.length;
  const step = angularStep(total);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stepRef = useRef(0);
  const thetaRef = useRef({ value: -Math.PI / 2 });
  const tokenRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0, r: 0 });
  const dragRef = useRef<DragState | null>(null);

  const [requestedIndex, setRequestedIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const thetaForStep = useCallback((s: number) => -Math.PI / 2 - s * step, [step]);

  /** Positions every card from the cached container size. No DOM reads. */
  const place = useCallback(
    (theta: number) => {
      const { w, h, r } = sizeRef.current;
      if (!w || !h) return;
      const cx = w / 2;
      const cy = h / 2 + r;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const a = angleAt(i, total, theta);
        const p = polarToCartesian(cx, cy, r, a);
        gsap.set(card, { x: p.x - w / 2, y: p.y - h / 2, rotation: toDegrees(tangentRotation(a)) });
      });
    },
    [total]
  );

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const measure = () => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        sizeRef.current = { w, h, r: getCarouselRadius(w) };
        place(thetaRef.current.value);
      };

      measure();
      stage.dataset.ready = "true";

      const ro = new ResizeObserver(measure);
      ro.observe(stage);
      const theta = thetaRef.current;
      return () => {
        ro.disconnect();
        // Rotation tweens are created in event handlers, outside this context.
        gsap.killTweensOf(theta);
      };
    },
    { scope: rootRef, dependencies: [place] }
  );

  const settle = useCallback(
    (index: number) => {
      setSettledIndex(index);
      setIsRotating(false);
      setAnnouncement(labels.announce(index + 1, total, scenes[index].label));
    },
    [labels, scenes, total]
  );

  const keepFocusOutOfScenes = () => {
    // Scenes become inert while moving; keep keyboard focus out of them.
    const active = document.activeElement;
    if (active instanceof HTMLElement && cardRefs.current.some((c) => c?.contains(active))) {
      rootRef.current?.focus({ preventScroll: true });
    }
  };

  /**
   * Turn the wheel to `nextStep` (which may equal the current step: a snap back).
   * "spin" is a deliberate turn from rest; "release" continues a motion already
   * in progress (a finger, or a turn interrupted by another click).
   */
  const rotateTo = (nextStep: number, feel: "spin" | "release") => {
    stepRef.current = nextStep;
    const index = wrapIndex(nextStep, total);
    const target = thetaForStep(nextStep);
    const token = ++tokenRef.current;

    keepFocusOutOfScenes();
    setRequestedIndex(index);

    if (prefersReducedMotion()) {
      gsap.killTweensOf(thetaRef.current);
      thetaRef.current.value = target;
      place(target);
      settle(index);
      return;
    }

    // Already moving? Don't ease in again from zero: that stutters on rapid clicks.
    const moving = gsap.isTweening(thetaRef.current) || feel === "release";
    setIsRotating(true);
    gsap.to(thetaRef.current, {
      value: target,
      duration: moving ? RELEASE_DURATION : duration,
      ease: moving ? RELEASE_EASE : SPIN_EASE,
      overwrite: true,
      onUpdate: () => place(thetaRef.current.value),
      onComplete: () => {
        if (token === tokenRef.current) settle(index);
      },
    });
  };

  const go = (delta: number) => {
    if (!delta) return;
    rotateTo(stepRef.current + delta, "spin");
  };

  const goTo = (index: number) => go(shortestStepDelta(wrapIndex(stepRef.current, total), index, total));

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  /* ---------------------------------------------------------
     Touch drag: the wheel follows the finger (arc length = R·θ,
     so the card under the finger moves 1:1). On release it either
     commits to the neighbouring scene (distance or flick) or springs
     back to where it was. Vertical gestures are left to page scroll
     (touch-action: pan-y). Mouse is excluded: desktop uses buttons/keys.
  --------------------------------------------------------- */

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    dragRef.current = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      theta0: 0,
      locked: false,
      lastX: e.clientX,
      lastT: e.timeStamp,
      vx: 0,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;

    if (!d.locked) {
      if (Math.abs(dx) < DRAG_SLOP && Math.abs(dy) < DRAG_SLOP) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        dragRef.current = null; // a vertical scroll, not ours
        return;
      }
      // Grab the wheel where it is, even mid-turn.
      gsap.killTweensOf(thetaRef.current);
      ++tokenRef.current;
      d.locked = true;
      d.theta0 = thetaRef.current.value;
      d.x0 = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
      keepFocusOutOfScenes();
      setIsRotating(true);
    }

    const r = sizeRef.current.r || 1;
    let dTheta = (e.clientX - d.x0) / r;
    // Rubber band past one full step.
    if (Math.abs(dTheta) > step) dTheta = Math.sign(dTheta) * (step + (Math.abs(dTheta) - step) * 0.3);
    thetaRef.current.value = d.theta0 + dTheta;
    place(thetaRef.current.value);

    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.vx = d.vx * 0.6 + ((e.clientX - d.lastX) / dt) * 0.4;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    dragRef.current = null;
    if (!d.locked) return;

    // How far past the current scene the wheel was pulled, in steps (+ = towards next).
    const pulled = (thetaForStep(stepRef.current) - thetaRef.current.value) / step;
    let delta = 0;
    if (pulled > COMMIT_FRACTION || (pulled > 0.03 && d.vx < -FLICK_VELOCITY)) delta = 1;
    else if (pulled < -COMMIT_FRACTION || (pulled < -0.03 && d.vx > FLICK_VELOCITY)) delta = -1;
    rotateTo(stepRef.current + delta, "release");
  };

  const arrowClass =
    "absolute z-20 bottom-[calc(9%+7.25rem)] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 text-white text-2xl bg-primary/80 rounded-full p-2 hover:scale-110 transition-transform duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

  return (
    <div
      ref={rootRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="relative w-full h-full outline-none touch-pan-y"
    >
      <button type="button" onClick={() => go(-1)} className={`${arrowClass} left-2 md:left-8`} aria-label={labels.prev}>
        <IoIosArrowBack aria-hidden="true" />
      </button>
      <button type="button" onClick={() => go(1)} className={`${arrowClass} right-2 md:right-8`} aria-label={labels.next}>
        <IoIosArrowForward aria-hidden="true" />
      </button>

      <div
        ref={stageRef}
        className="absolute inset-0 opacity-0 data-[ready=true]:opacity-100 transition-opacity duration-300"
      >
        {scenes.map((scene, i) => {
          const isActive = !isRotating && i === settledIndex;
          return (
            <div
              key={scene.id}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={scene.label}
              aria-hidden={!isActive}
              inert={!isActive}
              className="absolute left-0 top-0 w-full h-full origin-center will-change-transform pt-[84px] pb-[calc(9dvh+9.5rem)] lg:pb-[10%]"
            >
              {scene.render({ isActive })}
            </div>
          );
        })}
      </div>

      <nav aria-label={labels.index} className="absolute z-20 left-1/2 -translate-x-1/2 bottom-[calc(9%+7.5rem)] lg:bottom-[9%]">
        <ol className="flex items-center gap-1 sm:gap-3 font-space text-[0.7rem] sm:text-xs tracking-[0.25em]">
          {scenes.map((scene, i) => {
            const current = i === requestedIndex;
            return (
              <li key={scene.id} className="flex items-center gap-1 sm:gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-secondary/40">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={current ? "true" : undefined}
                  className={`px-2 py-2 uppercase transition-colors rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
                    current ? "text-primary" : "text-secondary/60 hover:text-secondary"
                  }`}
                >
                  {scene.label}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
