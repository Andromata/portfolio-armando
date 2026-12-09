"use client";
import { useRef } from "react";
import Image from "next/image";
import AnimatedText from "../../animatedText/components/AnimatedText";
import { useParallax } from "@/hooks/UseParallax";

/**
 * Portrait block carried over from the former Profile section:
 * gradient shape, scroll-revealed statement and parallax portrait.
 */
export default function AboutPortrait({ statement, alt }: { statement: string; alt: string }) {
  const container = useRef<HTMLDivElement>(null);

  useParallax({
    triggerContainer: container,
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#portrait-image",
    initialPosition: { yPercent: 0 },
    finalPosition: { yPercent: -10 },
  });

  return (
    <div className="bg-background h-[60dvh] min-h-[420px]" ref={container}>
      <div
        id="profile-section"
        className="h-full relative rounded-br-[120px] md:rounded-br-[300px] md:rounded-bl-[300px] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(335deg,rgba(230, 57, 70, 1) 0%, rgba(143, 36, 45, 1) 8%, rgba(69, 12, 12, 1) 19%, rgba(25, 26, 35, 1) 33%)",
        }}
      >
        {/* El espaciado va fuera de AnimatedText: su capa de revelado se ancla al borde superior del elemento. */}
        <div className="pt-16 md:pt-20">
          <AnimatedText as="p" containerId="#profile-section" className="font-space text-space-p">
            {statement}
          </AnimatedText>
        </div>
        <Image
          id="portrait-image"
          src="/autoretrato.png"
          alt={alt}
          width={1307}
          height={1508}
          sizes="(min-width: 768px) 80vw, 100vw"
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-full h-full md:w-[150%] md:h-[120%] object-contain z-10"
        />
      </div>
    </div>
  );
}
