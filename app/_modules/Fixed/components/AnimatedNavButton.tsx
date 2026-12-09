"use client";
import { useRef, type MouseEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Link } from "@/i18n/navigation";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedNavButtonProps {
  text: string;
  href: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/** Nav link with the split-letter roll on hover and keyboard focus. */
const AnimatedNavButton = ({ text, href, onClick, className = "" }: AnimatedNavButtonProps) => {
  const navItemRef = useRef<HTMLAnchorElement>(null);
  const primaryLabelRef = useRef<HTMLSpanElement>(null);
  const secondaryLabelRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const navItem = navItemRef.current;
    const navLabelPrimary = primaryLabelRef.current;
    const navLabelSecondary = secondaryLabelRef.current;

    if (!navItem || !navLabelPrimary || !navLabelSecondary) return;

    const splitTextPrimary = new SplitText(navLabelPrimary, { type: "chars" });
    const splitTextSecondary = new SplitText(navLabelSecondary, { type: "chars" });

    const primaryLetters = splitTextPrimary.chars;
    const secondaryLetters = splitTextSecondary.chars;

    gsap.set(primaryLetters, { y: "0%" });
    gsap.set(secondaryLetters, { y: "100%" });

    const roll = (active: boolean) => {
      const reduced = prefersReducedMotion();
      const vars = {
        duration: reduced ? 0 : 0.5,
        ease: active ? "power4.out" : "power4.in",
        stagger: { each: reduced ? 0 : 0.025, from: "center" as const },
      };
      gsap.to(primaryLetters, { y: active ? "-100%" : "0%", ...vars });
      gsap.to(secondaryLetters, { y: active ? "-100%" : "100%", ...vars });
    };

    const enter = () => roll(true);
    const leave = () => {
      if (navItem.matches(":focus-visible")) return;
      roll(false);
    };
    const blur = () => roll(false);

    navItem.addEventListener("mouseenter", enter);
    navItem.addEventListener("mouseleave", leave);
    navItem.addEventListener("focus", enter);
    navItem.addEventListener("blur", blur);

    return () => {
      navItem.removeEventListener("mouseenter", enter);
      navItem.removeEventListener("mouseleave", leave);
      navItem.removeEventListener("focus", enter);
      navItem.removeEventListener("blur", blur);
      splitTextPrimary.revert();
      splitTextSecondary.revert();
    };
  }, [text]);

  return (
    <li>
      <Link
        ref={navItemRef}
        href={href}
        onClick={onClick}
        className={`nav-item block text-base font-space ${className}`}
      >
        <span ref={primaryLabelRef} className="nav-label nav-label--primary">
          {text}
        </span>
        <span ref={secondaryLabelRef} className="nav-label nav-label--secondary" aria-hidden="true">
          {text}
        </span>
      </Link>
    </li>
  );
};

export default AnimatedNavButton;
