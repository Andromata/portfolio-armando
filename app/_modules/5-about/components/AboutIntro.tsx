"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";

/**
 * Line-masked intro and fading description, carried over from the former
 * About section. Animations run only without a reduced-motion preference;
 * otherwise the text is simply visible.
 */
export default function AboutIntro({ intro, description }: { intro: string; description: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-about-intro]", {
          type: "words,lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          onSplit: (instance) =>
            gsap.from(instance.lines, {
              yPercent: 120,
              stagger: 0.1,
              scrollTrigger: {
                trigger: root.current,
                scrub: 1.5,
                start: "top 85%",
                end: "top 35%",
              },
            }),
        });

        gsap.fromTo(
          "[data-about-description]",
          { opacity: 0 },
          {
            opacity: 1,
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 25%", scrub: 3 },
          }
        );

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="flex flex-col gap-6">
      <p data-about-intro className="font-space text-space-h2 max-w-[30ch]">
        {intro}
      </p>
      <p data-about-description className="font-space text-space-p max-w-[60ch] [&_strong]:font-medium">
        {description}
      </p>
    </div>
  );
}
