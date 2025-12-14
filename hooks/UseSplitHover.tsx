"use client";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

export const useSplitHover = (selector: string) => {
  useGSAP(() => {
    const split = new SplitText(selector, { type: "chars" });
    split.chars.forEach((char: Element) => {
      const htmlChar = char as HTMLElement;
      htmlChar.style.display = "inline-block";

      // Hover IN
      char.addEventListener("mouseenter", () => {
        gsap.to(char, {
          fontWeight: 900,
          fontFamily: "var(--font-league-spartan)",
          scale: gsap.utils.random(1.3, 1.5), // Random for organic feel
          y: gsap.utils.random(-6, -10),
          rotation: gsap.utils.random(-4, -8),
          duration: 0.35,
          ease: "elastic.out(1, 0.5)", // Springy, organic overshoot
        });
      });

      // Hover OUT
      char.addEventListener("mouseleave", () => {
        gsap.to(char, {
          fontWeight: 400,
          fontFamily: "var(--font-space-grotesk)",
          scale: 1,
          y: 0,
          rotation: 0,
          duration: 0.4,
          ease: "sine.in", // Softer return for fluidity
        });
      });
    });

    return () => {
      split.revert();
    };
  }, [selector]);
};
