"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

import { scrollState } from "@/lib/scroll";
import { LAB_SCROLL, PINNED_QUERY } from "../labConfig";

interface LabScrollOptions {
  enabled: boolean;
  sectionRef: React.RefObject<HTMLElement | null>;
  progressRef: React.RefObject<HTMLElement | null>;
  count: number;
  select: (index: number) => void;
  getRequested: () => number;
}

const vh = () => window.innerHeight / 100;

/**
 * Scroll ↔ study synchronization for the pinned Lab.
 *
 * The exploration range starts after the entrance and gives each study
 * `studyVh`. Scroll position maps to a study index with hysteresis; crossing a
 * threshold calls `select`, which plays the complete shutter timeline (never
 * scrubbed). Navigation is suspended while a programmatic scroll runs, while
 * an experiment owns a gesture, and while the settings panel is open. When a
 * suspension ends, the current position is evaluated once: the user is never
 * scrolled back.
 */
export function useLabScroll({ enabled, sectionRef, progressRef, count, select, getRequested }: LabScrollOptions) {
  const lenis = useLenis();
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const programmaticRef = useRef(false);
  const locks = useRef({ gesture: false, panel: false });

  /** Map the exploration progress to a study, with hysteresis at boundaries. */
  const evaluate = useCallback(() => {
    const st = triggerRef.current;
    if (!st || count < 2) return;
    if (programmaticRef.current || scrollState.programmatic) return;
    if (locks.current.gesture || locks.current.panel) return;

    const pos = st.progress * count;
    const current = getRequested();
    const h = LAB_SCROLL.hysteresis;
    let next = current;
    if (pos >= current + 1 + h) next = Math.floor(pos - h);
    else if (pos < current - h) next = Math.floor(pos + h);
    next = Math.min(count - 1, Math.max(0, next));
    if (next !== current) select(next);
  }, [count, getRequested, select]);

  useGSAP(
    () => {
      if (!enabled) return;
      const section = sectionRef.current;
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add(PINNED_QUERY, () => {
        triggerRef.current = ScrollTrigger.create({
          trigger: section,
          start: () => `top+=${LAB_SCROLL.entranceVh * vh()} top`,
          end: () => `+=${count * LAB_SCROLL.studyVh * vh()}`,
          invalidateOnRefresh: true,
          onUpdate: evaluate,
        });
        // Overall section progress, for the topbar line.
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (progressRef.current) gsap.set(progressRef.current, { scaleX: self.progress });
          },
        });

        // A finished scroll (programmatic or not) settles on the position it reached.
        const onScrollEnd = () => {
          programmaticRef.current = false;
          evaluate();
        };
        ScrollTrigger.addEventListener("scrollEnd", onScrollEnd);
        return () => {
          ScrollTrigger.removeEventListener("scrollEnd", onScrollEnd);
          triggerRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [enabled, count, evaluate] }
  );

  /** Scroll position at the centre of a study's interval. */
  const studyY = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      if (!section) return null;
      const top = section.getBoundingClientRect().top + window.scrollY;
      return top + (LAB_SCROLL.entranceVh + (index + 0.5) * LAB_SCROLL.studyVh) * vh();
    },
    [sectionRef]
  );

  /** Bring the scroll position to a study without the scroll navigating on its way. */
  const scrollToStudy = useCallback(
    (index: number) => {
      const y = studyY(index);
      if (y === null || Math.abs(window.scrollY - y) < 2) return;
      programmaticRef.current = true;
      if (lenis) {
        lenis.scrollTo(y, { duration: LAB_SCROLL.selectScroll, force: true });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    [lenis, studyY]
  );

  /** Direct selection: the shutter starts now; the scroll follows silently. */
  const selectAndScroll = useCallback(
    (index: number) => {
      select(index);
      if (enabled) scrollToStudy(index);
    },
    [enabled, select, scrollToStudy]
  );

  /** True while the scroll position is outside the exploration range. */
  const outsideRange = useCallback(() => {
    const st = triggerRef.current;
    return !!st && (window.scrollY < st.start - 1 || window.scrollY > st.end + 1);
  }, []);

  const setGestureLock = useCallback(
    (on: boolean) => {
      locks.current.gesture = on;
      if (!on) evaluate();
    },
    [evaluate]
  );

  const setPanelLock = useCallback(
    (on: boolean) => {
      locks.current.panel = on;
      if (on) lenis?.stop();
      else {
        lenis?.start();
        evaluate();
      }
    },
    [lenis, evaluate]
  );

  return { selectAndScroll, scrollToStudy, outsideRange, setGestureLock, setPanelLock };
}
