"use client";

import { useRef, useState, type ComponentType } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface KineticItem {
  key: string;
  label: string;
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

interface KineticTypographyProps {
  defaultWord: string;
  items: KineticItem[];
}

/**
 * Refined HoverTextReveal. A word rolls out letter by letter and the next one
 * rolls in. Pointer, touch and keyboard focus all call the same `show(index)`.
 * Index -1 is the default word.
 */
export default function KineticTypography({ defaultWord, items }: KineticTypographyProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(-1);
  const [announced, setAnnounced] = useState(defaultWord);
  const words = [defaultWord, ...items.map((i) => i.label)];

  const { contextSafe } = useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const wordEls = root.querySelectorAll<HTMLElement>("[data-word]");
      wordEls.forEach((el, i) => {
        const split = new SplitText(el, { type: "chars" });
        gsap.set(split.chars, { yPercent: i === 0 ? 0 : 110 });
        gsap.set(el, { opacity: 1 });
      });
      currentRef.current = -1;
    },
    { scope: rootRef, dependencies: [words.join("|")], revertOnUpdate: true }
  );

  // contextSafe only wraps the handler; refs are read when it runs, not during render.
  // eslint-disable-next-line react-hooks/refs
  const show = contextSafe((index: number) => {
    const root = rootRef.current;
    if (!root || index === currentRef.current) return;
    const reduced = prefersReducedMotion();
    const wordEls = root.querySelectorAll<HTMLElement>("[data-word]");
    const tiles = root.querySelectorAll<HTMLElement>("[data-tile]");
    const outgoing = wordEls[currentRef.current + 1]?.querySelectorAll("div");
    const incoming = wordEls[index + 1]?.querySelectorAll("div");
    const duration = reduced ? 0 : 0.6;
    const stagger = { each: reduced ? 0 : 0.025, from: "center" as const };

    if (outgoing) {
      gsap.to(outgoing, {
        yPercent: -110,
        duration,
        ease: "power4.out",
        stagger,
        overwrite: true,
        onComplete: () => {
          gsap.set(outgoing, { yPercent: 110 });
        },
      });
    }
    if (incoming) {
      gsap.fromTo(
        incoming,
        { yPercent: 110 },
        { yPercent: 0, duration, ease: "power4.out", stagger, overwrite: true }
      );
    }

    tiles.forEach((tile, i) => {
      const active = i === index;
      gsap.to(tile, {
        scale: active ? 1.12 : 1,
        backgroundColor: active ? "#A8DADC" : "#E63946",
        color: active ? "#191A23" : "#F1F1F1",
        duration: reduced ? 0 : 0.3,
        ease: "power4.out",
      });
    });

    currentRef.current = index;
    setAnnounced(words[index + 1]);
  });

  return (
    <div
      ref={rootRef}
      className="flex flex-col-reverse items-center justify-center gap-10 w-full h-full px-4"
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") show(-1);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) show(-1);
      }}
    >
      <ul className="flex flex-wrap justify-center gap-3 max-w-full">
        {items.map(({ key, label, Icon }, i) => (
          <li key={key}>
            <button
              type="button"
              data-tile
              aria-label={label}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") show(i);
              }}
              onFocus={() => show(i)}
              onClick={() => show(i)}
              className="grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary text-neutral will-change-transform touch-manipulation focus-visible:outline-neutral"
            >
              <Icon aria-hidden className="w-6 h-6 md:w-7 md:h-7" />
            </button>
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden font-league font-black uppercase leading-none text-center text-[clamp(2.5rem,10vw,7rem)] h-[1.05em]"
      >
        {words.map((word, i) => (
          <span
            key={`${i}-${word}`}
            data-word
            className={`absolute inset-x-0 top-0 whitespace-nowrap ${i === 0 ? "text-primary" : "text-highlights opacity-0"}`}
          >
            {word}
          </span>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {announced}
      </p>
    </div>
  );
}
