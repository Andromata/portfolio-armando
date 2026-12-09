"use client";

import type { MouseEvent } from "react";
import { usePathname } from "@/i18n/navigation";
import { scrollToSection } from "@/lib/scroll";

/**
 * Returns href + click handler for a home section link.
 * On the home page the click is intercepted for a smooth scroll that still
 * updates the URL hash; elsewhere it is a normal navigation to "/#id" and
 * the home page scrolls on arrival.
 */
export function useSectionNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (id: string, onNavigate?: () => void) => ({
    href: `/#${id}`,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      onNavigate?.();
      if (!isHome) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      scrollToSection(id, { updateHash: true });
    },
  });
}
