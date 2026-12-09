"use client";

import { useEffect, useState } from "react";

export type NavSurface = "light" | "dark" | null;

/**
 * Which marked surface ([data-nav-surface]) sits under the top of the viewport.
 * Sections that need the navbar to stay legible over their headings opt in
 * with the attribute; everywhere else the result is null and the navbar keeps
 * its transparent look. One hit-test per scroll frame, state only on change.
 */
export function useNavSurface(): NavSurface {
  const [surface, setSurface] = useState<NavSurface>(null);

  useEffect(() => {
    let frame = 0;
    const probe = () => {
      frame = 0;
      // A pinned chapter bar sits right under the backing: take its tone so both read as one.
      const bar = document.querySelector<HTMLElement>("[data-chapter-nav]");
      if (bar && bar.getBoundingClientRect().top <= 70) {
        setSurface(bar.dataset.tone === "dark" ? "dark" : "light");
        return;
      }
      const x = Math.round(window.innerWidth / 2);
      const hit = document
        .elementsFromPoint(x, 30)
        .find((el) => el.closest("[data-nav-surface]") && !el.closest("header"));
      const value = hit?.closest("[data-nav-surface]")?.getAttribute("data-nav-surface");
      setSurface(value === "light" || value === "dark" ? value : null);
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

  return surface;
}
