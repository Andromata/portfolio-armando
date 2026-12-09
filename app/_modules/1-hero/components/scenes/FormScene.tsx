"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useInView } from "@/app/hooks/useInView";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { TransformArtwork, TRANSFORM_MORPH_TIMING, morphTo, resetShape } from "@/app/_modules/shared/transform-artwork";
import { useSceneEntrance } from "../../hooks/useSceneEntrance";
import type { SceneRenderProps } from "../HeroCarousel";

interface FormSceneProps extends SceneRenderProps {
  description: string;
  artworkLabel: string;
}

/**
 * FORM: the original TRANSFORM composition. The red lettering is revealed
 * through a clip path that morphs skull → alien → robot → skull.
 * The loop plays only while the scene is active and on screen.
 */
export default function FormScene({ isActive, description, artworkLabel }: FormSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<SVGPathElement>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(rootRef, { threshold: 0 });

  useSceneEntrance(rootRef, isActive);

  useGSAP(
    () => {
      const clip = clipRef.current;
      if (!clip || prefersReducedMotion()) return;

      const { hold } = TRANSFORM_MORPH_TIMING;
      const loop = gsap.timeline({ repeat: -1, paused: true });
      loop
        .add(morphTo(clip, "alien"))
        .add(morphTo(clip, "robot"), `+=${hold}`)
        .add(morphTo(clip, "skull"), `+=${hold}`);
      loopRef.current = loop;

      return () => {
        loop.kill();
        loopRef.current = null;
        resetShape(clip, "skull");
      };
    },
    { scope: rootRef }
  );

  useGSAP(() => {
    const loop = loopRef.current;
    if (!loop) return;
    if (isActive && inView) loop.play();
    else loop.pause();
  }, [isActive, inView]);

  return (
    <div ref={rootRef} className="flex flex-col h-full items-center justify-center text-center w-full px-9 gap-4">
      <div data-enter className="opacity-0 h-[30vh] sm:h-[50vh] lg:h-[55vh] w-auto max-w-full flex items-center justify-center">
        <TransformArtwork clipRef={clipRef} title={artworkLabel} className="h-full w-auto max-w-full" />
      </div>
      <p
        data-enter
        className="opacity-0 font-space text-secondary/80 max-w-[320px] sm:max-w-[400px] lg:max-w-[500px] text-[1.125rem] sm:text-[1.25rem] lg:text-[1.375rem]"
      >
        {description}
      </p>
    </div>
  );
}
