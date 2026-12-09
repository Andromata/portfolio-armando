"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { LAB_SCROLL, PINNED_QUERY } from "../labConfig";

interface LabEntranceOptions {
  enabled: boolean;
  sectionRef: React.RefObject<HTMLElement | null>;
  /** Positioning root shared by the big and the compact words. */
  rootRef: React.RefObject<HTMLElement | null>;
  /** Box the monumental words are fitted into. */
  boxRef: React.RefObject<HTMLElement | null>;
  /** The workspace, entering from the right. Topbar chrome is marked [data-lab-chrome]. */
  enterRef: React.RefObject<HTMLElement | null>;
}

/** Offset of `el` inside `root`, ignoring transforms (offsetParent chain). */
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

/** Line height of the monumental words, as a fraction of their font size. */
const LEADING = 0.86;

/**
 * Size each word on its own so it fills the box width, capped so the stack
 * fits the box height. Measured at 100px, so one read and one write per word.
 */
function fitWords(box: HTMLElement, words: HTMLElement[]) {
  const width = box.clientWidth;
  const perLine = box.clientHeight / (words.length * LEADING);
  words.forEach((w) => (w.style.fontSize = "100px"));
  const natural = words.map((w) => w.offsetWidth);
  words.forEach((w, i) => {
    const size = Math.min((width / natural[i]) * 100, perLine);
    w.style.fontSize = `${Math.floor(size * 100) / 100}px`;
  });
}

/**
 * The Lab entrance: DESIGN / ENGINEERING / LAB., each word fitted to the box,
 * scrubbed into the one-line topbar title while the workspace enters from the
 * right. Transforms only; fully reversible.
 */
export function useLabEntrance({ enabled, sectionRef, rootRef, boxRef, enterRef }: LabEntranceOptions) {
  useGSAP(
    () => {
      if (!enabled) return;
      const section = sectionRef.current;
      const root = rootRef.current;
      const box = boxRef.current;
      if (!section || !root || !box) return;

      const big = gsap.utils.toArray<HTMLElement>("[data-lab-word='big']", root);
      const small = gsap.utils.toArray<HTMLElement>("[data-lab-word='small']", root);
      if (!big.length || big.length !== small.length) return;

      const mm = gsap.matchMedia();
      mm.add(PINNED_QUERY, () => {
        fitWords(box, big);
        const ro = new ResizeObserver(() => {
          fitWords(box, big);
          ScrollTrigger.refresh();
        });
        ro.observe(box);
        document.fonts?.ready.then(() => {
          fitWords(box, big);
          ScrollTrigger.refresh();
        });

        gsap.set(small, { autoAlpha: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${LAB_SCROLL.entranceVh * (window.innerHeight / 100)}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        big.forEach((word, i) => {
          const target = small[i];
          tl.fromTo(
            word,
            { x: 0, y: 0, scale: 1 },
            {
              x: () => offsetWithin(target, root).x - offsetWithin(word, root).x,
              y: () => offsetWithin(target, root).y - offsetWithin(word, root).y,
              scale: () => target.offsetWidth / word.offsetWidth,
              transformOrigin: "0 0",
              duration: 0.75,
            },
            i * 0.05
          );
        });
        if (enterRef.current) {
          tl.fromTo(
            enterRef.current,
            { xPercent: 100, autoAlpha: 0 },
            { xPercent: 0, autoAlpha: 1, duration: 0.65, ease: "power2.out" },
            0.35
          );
        }
        const chrome = gsap.utils.toArray<HTMLElement>("[data-lab-chrome]", root);
        if (chrome.length) tl.fromTo(chrome, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.7);
        // Hand over to the real (accessible, crisp) compact title at the end.
        tl.set(big, { autoAlpha: 0 }, 0.99).set(small, { autoAlpha: 1 }, 0.99);

        return () => ro.disconnect();
      });
      return () => mm.revert();
    },
    { dependencies: [enabled] }
  );
}
