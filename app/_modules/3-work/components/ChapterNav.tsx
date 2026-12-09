"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToSection } from "@/lib/scroll";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface ChapterNavItem {
  id: string;
  number: string;
  label: string;
}

/** Space the sticky bars occupy: the navbar backing (68px) plus this bar. */
const SCROLL_OFFSET = 68 + 52;

/**
 * Contextual chapter navigation. Native anchors, enhanced with the site's
 * smooth scroll and a top offset. Sticky inside its parent only; no pinning,
 * no scroll takeover. The current chapter follows the reading position.
 */
export default function ChapterNav({ items, label }: { items: ChapterNavItem[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  // On small screens the tabs scroll sideways: keep the active one in view.
  // Only the bar scrolls; the page does not move.
  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current='location']")?.parentElement;
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    const left = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
    list.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [active]);

  // Follow the surface right under the bar, so it matches the navbar backing above it.
  useEffect(() => {
    let frame = 0;
    const probe = () => {
      frame = 0;
      const hit = document
        .elementsFromPoint(Math.round(window.innerWidth / 2), SCROLL_OFFSET + 4)
        .find((el) => el.closest("[data-nav-surface]") && !el.closest("header"));
      setDark(hit?.closest("[data-nav-surface]")?.getAttribute("data-nav-surface") === "dark");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(probe);
    };
    probe();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: `-${SCROLL_OFFSET + 8}px 0px -55% 0px` }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      data-chapter-nav
      data-tone={dark ? "dark" : "light"}
      aria-label={label}
      className={`sticky top-[68px] z-[150] backdrop-blur-sm border-y transition-colors duration-300 ${
        dark ? "bg-secondary/95 border-neutral/15 text-neutral" : "bg-background/95 border-secondary/15 text-secondary"
      }`}
    >
      <ul ref={listRef} className="relative mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 flex items-stretch overflow-x-auto [scrollbar-width:none]">
        {items.map((item) => {
          const current = active === item.id;
          return (
            <li key={item.id} className="shrink-0 md:flex-1 md:max-w-[22rem]">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id, { updateHash: true, offset: SCROLL_OFFSET });
                }}
                className={`flex items-center gap-2 whitespace-nowrap h-[52px] px-3 md:px-4 border-b-2 font-space text-ed-control transition-colors focus-visible:outline-primary ${
                  current
                    ? `border-primary ${dark ? "text-neutral" : "text-secondary"}`
                    : `border-transparent ${dark ? "text-neutral/60 hover:text-neutral" : "text-secondary/60 hover:text-secondary"}`
                }`}
              >
                <span className={`tabular-nums ${current ? "text-primary" : ""}`}>{item.number}</span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
