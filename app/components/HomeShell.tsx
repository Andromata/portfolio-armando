"use client";

import { useEffect, useState } from "react";
import PageLoader from "./PageLoader";
import { scrollToSection } from "@/lib/scroll";

/**
 * Client-only concerns of the home page: the initial loader and scrolling to
 * a hash on arrival (e.g. "/#work" from a case study) or on back/forward.
 */
export default function HomeShell() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (document.readyState === "complete") {
      const id = window.setTimeout(() => setIsLoading(false), 0);
      return () => window.clearTimeout(id);
    }
    let delay: number | undefined;
    const handleLoad = () => {
      // Pequeño delay para que las animaciones GSAP se inicialicen
      delay = window.setTimeout(() => setIsLoading(false), 300);
    };
    window.addEventListener("load", handleLoad);
    const fallbackTimer = window.setTimeout(() => setIsLoading(false), 1000);
    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(delay);
    };
  }, []);

  // Hash on arrival, once the loader is gone and pinned sections have measured.
  useEffect(() => {
    if (isLoading) return;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(() => scrollToSection(id), 150);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  // Browser back/forward between hashes.
  useEffect(() => {
    const onPopState = () => {
      const id = window.location.hash.slice(1);
      if (id) scrollToSection(id);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return <PageLoader isLoading={isLoading} />;
}
