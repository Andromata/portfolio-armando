"use client";

import { useRef, type Ref } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * CRAFT is an intentional English artistic word in every locale. The whole
 * section is decorative (aria-hidden): Selected Work carries the real heading.
 */
const WORD = "CRAFT";

/** Work grid gutter (matches `px-5 md:px-10 lg:px-16` inside `max-w-[1440px]`). */
function workGridLeft(viewportWidth: number) {
  const gutter = viewportWidth >= 1024 ? 64 : viewportWidth >= 768 ? 40 : 20;
  return Math.max(0, (viewportWidth - 1440) / 2) + gutter;
}

function Line({ wordRef, lineRef, className }: { wordRef?: Ref<HTMLSpanElement>; lineRef: Ref<HTMLDivElement>; className: string }) {
  return (
    <div ref={lineRef} className={`relative w-full text-center will-change-transform ${className}`}>
      <span
        ref={wordRef}
        className="inline-block font-league font-black leading-[0.8] tracking-[-0.04em] text-[clamp(3.5rem,24vw,22rem)]"
      >
        {WORD}
      </span>
    </div>
  );
}

/**
 * Scroll narrative between the hero and Selected Work.
 *
 * Three CRAFT lines enter from alternating sides, converge onto the red middle
 * line, and that line scales down into the left edge of the Work grid, where it
 * reads as the introduction to the section below.
 *
 * One timeline, scrubbed by one ScrollTrigger across a tall section with a
 * CSS-sticky stage (no pin, no pin-spacer). All tweens are fromTo, so scrubbing
 * either way is deterministic. Breakpoints and reduced motion run through
 * gsap.matchMedia, which reverts and rebuilds cleanly; function-based values
 * are re-measured on every refresh (resize, font load).
 */
export default function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLDivElement>(null);
  const line2 = useRef<HTMLDivElement>(null);
  const line3 = useRef<HTMLDivElement>(null);
  const word2 = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", small: "(max-width: 899px)" },
        (context) => {
          const { motion, small } = context.conditions as { motion: boolean; small: boolean };
          const section = sectionRef.current;
          const stage = stageRef.current;
          const word = word2.current;
          if (!motion || !section || !stage || !word) return;

          const minScale = small ? 0.4 : 0.2;

          // Distance from the middle word's centre to its resting place:
          // bottom-left of the stage, aligned to the Work grid's left edge.
          const target = () => {
            const s = minScale;
            const w = word.offsetWidth;
            const h = word.offsetHeight;
            const line = word.parentElement as HTMLElement;
            const cx0 = line.offsetLeft + word.offsetLeft + w / 2;
            const cy0 = line.offsetTop + word.offsetTop + h / 2;
            const cx = workGridLeft(stage.clientWidth) + (w * s) / 2;
            const cy = stage.clientHeight - (small ? 40 : 56) - (h * s) / 2;
            return { x: cx - cx0, y: cy - cy0 };
          };

          // Timeline units: section is 170 units tall (vh); the stage sticks for the last 70.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          // 1. Enter from alternating sides while the section rises into view.
          tl.fromTo(line1.current, { xPercent: 100 }, { xPercent: 0, duration: 70 }, 30)
            .fromTo(line2.current, { xPercent: -100 }, { xPercent: 0, duration: 70 }, 30)
            .fromTo(line3.current, { xPercent: 100 }, { xPercent: 0, duration: 70 }, 30);

          // 2. Converge onto the middle line.
          tl.fromTo(line1.current, { yPercent: 0, autoAlpha: 1 }, { yPercent: 100, duration: 25 }, 100)
            .fromTo(line3.current, { yPercent: 0, autoAlpha: 1 }, { yPercent: -100, duration: 25 }, 100)
            .to([line1.current, line3.current], { autoAlpha: 0, duration: 6 }, 119);

          // 3. Resolve: the red word scales down into the Work grid.
          tl.fromTo(
            word,
            { x: 0, y: 0, scale: 1 },
            {
              x: () => target().x,
              y: () => target().y,
              scale: minScale,
              duration: 38,
              ease: "power1.inOut",
            },
            127
          );
          tl.set({}, {}, 170);
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="craft"
      aria-hidden="true"
      className="relative w-full bg-secondary h-[170vh] motion-reduce:h-auto"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] overflow-hidden flex flex-col justify-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-24"
      >
        <Line lineRef={line1} className="text-neutral motion-reduce:hidden" />
        <Line lineRef={line2} wordRef={word2} className="z-[2] text-primary" />
        <Line lineRef={line3} className="text-neutral motion-reduce:hidden" />
      </div>
    </section>
  );
}
