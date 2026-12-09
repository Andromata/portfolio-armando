"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { preloadDemo } from "../components/ExperimentDemo";

/** Longest the covered stage waits for a cold demo chunk before revealing anyway. */
const CHUNK_WAIT = 400;

/**
 * Shutter timing, in seconds. Total ≈ 1.1–1.3s: slow enough to read the study
 * number on the red layer, short enough not to stall navigation.
 */
const TIMING = {
  exit: 0.2, // current study recedes
  cover: 0.35, // red layer rises
  number: 0.35, // study number enters on the red layer
  hold: 0.2, // stage stays covered with the number readable
  height: 0.2, // stage adapts to the next study, still covered
  reveal: 0.45, // red layer lifts
  type: 0.5, // title and study number settle
};

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const nextFrames = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

export interface LabControllerRefs {
  /** Stage frame: its height is held while the stage is covered. */
  frame: React.RefObject<HTMLDivElement | null>;
  /** Demo slots wrapper: the part that exits and returns. */
  slots: React.RefObject<HTMLDivElement | null>;
  /** Red editorial layer that covers the stage. */
  shutter: React.RefObject<HTMLDivElement | null>;
  /** Scope holding the [data-lab-reveal] study number and title. */
  scope: React.RefObject<HTMLDivElement | null>;
}

/**
 * Lab navigation and the Shutter Transition.
 *
 * `requestedIndex` follows input immediately (index, selector, counter).
 * `shownIndex` is the study mounted on stage; it only changes while the
 * shutter covers the stage. Each request takes a token: a newer request kills
 * the running timeline and covers again from wherever the shutter is, and only
 * the latest token may swap or reveal. Visited studies stay mounted (keep-alive)
 * so their parameters survive.
 */
export function useLabController(slugs: string[], refs: LabControllerRefs) {
  const count = slugs.length;
  const [requestedIndex, setRequestedIndex] = useState(0);
  const [shownIndex, setShownIndex] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  /** Last study that settled after a user navigation; null before any. */
  const [settledIndex, setSettledIndex] = useState<number | null>(null);

  const requestedRef = useRef(0);
  const shownRef = useRef(0);
  const tokenRef = useRef(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pendingRevealRef = useRef<number | null>(null);
  const { frame: frameRef, slots: slotsRef, shutter: shutterRef, scope: scopeRef } = refs;

  const reveal = useCallback(
    (token: number) => {
      if (token !== tokenRef.current) return;
      const frame = frameRef.current;
      const slots = slotsRef.current;
      const shutter = shutterRef.current;
      if (!frame || !slots || !shutter) return;

      const slot = slots.querySelector<HTMLElement>(`[data-slot="${shownRef.current}"]`);
      const from = frame.offsetHeight;
      // Border included: the frame's height is its border box.
      const to = slot ? slot.offsetHeight + (frame.offsetHeight - frame.clientHeight) : from;
      const type = gsap.utils.toArray<HTMLElement>("[data-lab-reveal]", scopeRef.current);

      tlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(frame, { clearProps: "height" });
          if (tlRef.current === tl) tlRef.current = null;
          setSettledIndex(shownRef.current);
        },
      });
      if (Math.abs(to - from) > 1) {
        tl.fromTo(frame, { height: from }, { height: to, duration: TIMING.height, ease: "power2.inOut" });
      }
      tl.set(shutter, { transformOrigin: "50% 0%" })
        .to(shutter.firstElementChild, { yPercent: -40, autoAlpha: 0, duration: TIMING.reveal * 0.6, ease: "power2.in" })
        .to(shutter, { scaleY: 0, duration: TIMING.reveal, ease: "power3.inOut" }, "<0.1")
        .to(slots, { autoAlpha: 1, y: 0, duration: TIMING.reveal, ease: "power2.out" }, "<0.1")
        .fromTo(
          type,
          { yPercent: 100 },
          { yPercent: 0, duration: TIMING.type, stagger: 0.08, ease: "power3.out" },
          "<0.15"
        );
      tlRef.current = tl;
    },
    [frameRef, slotsRef, shutterRef, scopeRef]
  );

  /** Runs while the stage is covered: mount the latest request, then reveal. */
  const swap = useCallback(
    async (token: number, ready: Promise<unknown>) => {
      const frame = frameRef.current;
      if (frame) frame.style.height = `${frame.offsetHeight}px`;
      // Hold the cover long enough to read the number, and for a cold chunk.
      await Promise.all([Promise.race([ready, wait(CHUNK_WAIT)]), wait(TIMING.hold * 1000)]);
      if (token !== tokenRef.current) return;

      const next = requestedRef.current;
      if (next === shownRef.current) {
        reveal(token);
        return;
      }
      shownRef.current = next;
      pendingRevealRef.current = token;
      setShownIndex(next);
      setVisited((v) => (v.includes(next) ? v : [...v, next]));
    },
    [frameRef, reveal]
  );

  // After the new study commits, give a lazy demo a couple of frames to
  // resolve its Suspense boundary, then measure and reveal.
  useLayoutEffect(() => {
    const token = pendingRevealRef.current;
    if (token === null) return;
    pendingRevealRef.current = null;
    nextFrames(() => reveal(token));
  }, [shownIndex, reveal]);

  const select = useCallback(
    (index: number) => {
      if (count === 0) return;
      const i = ((index % count) + count) % count;
      if (i === requestedRef.current) return;
      requestedRef.current = i;
      setRequestedIndex(i);
      const token = ++tokenRef.current;
      const ready = preloadDemo(slugs[i]);

      const frame = frameRef.current;
      const slots = slotsRef.current;
      const shutter = shutterRef.current;
      tlRef.current?.kill();
      tlRef.current = null;

      if (prefersReducedMotion() || !frame || !slots || !shutter) {
        // Instant: no shutter, no height tween. The announcement still fires.
        if (shutter) gsap.set(shutter, { scaleY: 0 });
        if (slots) gsap.set(slots, { clearProps: "opacity,visibility,transform" });
        if (frame) gsap.set(frame, { clearProps: "height" });
        gsap.set(gsap.utils.toArray("[data-lab-reveal]", scopeRef.current), { clearProps: "transform" });
        shownRef.current = i;
        setShownIndex(i);
        setVisited((v) => (v.includes(i) ? v : [...v, i]));
        setSettledIndex(i);
        return;
      }

      // Cover from wherever the shutter is, so rapid input never snaps.
      const covered = Number(gsap.getProperty(shutter, "scaleY")) || 0;
      if (covered === 0) gsap.set(shutter, { transformOrigin: "50% 100%" });
      const number = shutter.firstElementChild;
      const tl = gsap.timeline();
      tl.to(slots, { autoAlpha: 0.4, y: -16, duration: TIMING.exit, ease: "power2.in" }, 0)
        .to(shutter, { scaleY: 1, duration: TIMING.cover * (1 - covered), ease: "power3.inOut" }, covered > 0 ? 0 : 0.05)
        .fromTo(
          number,
          { yPercent: 40, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: TIMING.number, ease: "power3.out" },
          covered > 0 ? 0 : "-=0.15"
        )
        .call(() => {
          void swap(token, ready);
        });
      tlRef.current = tl;
    },
    [count, slugs, frameRef, slotsRef, shutterRef, scopeRef, swap]
  );

  const go = useCallback((delta: number) => select(requestedRef.current + delta), [select]);
  /** Latest requested index, read from event handlers and scroll callbacks. */
  const getRequested = useCallback(() => requestedRef.current, []);

  // Unmount: stop the transition and invalidate any pending swap.
  useEffect(() => {
    const tl = tlRef;
    const token = tokenRef;
    return () => {
      tl.current?.kill();
      token.current++;
    };
  }, []);

  return { requestedIndex, shownIndex, visited, settledIndex, select, go, getRequested };
}

export type LabController = ReturnType<typeof useLabController>;
