import { useCallback, useState } from "react";
import { Section } from "../utils/types";
import { createHeroIntroTimeline } from "../utils/heroAnimations";
import { createNextTransitionTimeline, createPrevTransitionTimeline } from "../utils/transitionAnimations";

// Exportar hook de mouse tilt
export { useMouseTilt } from "./useMouseTilt";

interface UseHeroAnimationProps {
  sections: Section[];
}

export const useHeroAnimation = ({ sections }: UseHeroAnimationProps) => {
  const [currentHeroIndex, setCurrentHeroIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);

  const prevHeroElement = sections[currentHeroIndex - 1]?.ref.current || null;
  const currentHeroElement = sections[currentHeroIndex]?.ref.current || null;
  const nextHeroElement = sections[currentHeroIndex + 1]?.ref.current || null;

  const getSection = (string: 'PREV' | 'NEXT' | 'CURRENT') => {
    if (string === 'PREV') return sections[currentHeroIndex - 1];
    if (string === 'NEXT') return sections[currentHeroIndex + 1];
    return sections[currentHeroIndex];
  }


  // Las animaciones ahora están encapsuladas en las factories
  // No necesitamos estas funciones individuales
  
  const goNext = useCallback(() => {
    if (isAnimating) return;
    if (currentHeroIndex === 2) return;
    if (!currentHeroElement || !nextHeroElement) return;

    setIsAnimating(true);

    createNextTransitionTimeline(
      currentHeroElement,
      nextHeroElement,
      getSection('NEXT').title,
      getSection('NEXT').description,
      () => {
        setCurrentHeroIndex(currentHeroIndex + 1);
        setIsAnimating(false);
      }
    );
  }, [isAnimating, currentHeroIndex, currentHeroElement, nextHeroElement]);

  const goPrev = useCallback(() => {
    if (isAnimating) return;
    if (currentHeroIndex === 0) return;
    if (!currentHeroElement || !prevHeroElement) return;

    setIsAnimating(true);

    createPrevTransitionTimeline(
      currentHeroElement,
      prevHeroElement,
      getSection('PREV').title,
      getSection('PREV').description,
      () => {
        setCurrentHeroIndex(currentHeroIndex - 1);
        setIsAnimating(false);
      }
    );
  }, [isAnimating, currentHeroIndex, currentHeroElement, prevHeroElement]);

  const initializeHero = useCallback(({ tl }: { tl: GSAPTimeline }) => {
    const introTl = createHeroIntroTimeline(sections);
    tl.add(introTl);
  }, [sections]);

  return {
    initializeHero,
    setIsAnimating,
    isAnimating,
    goNext,
    goPrev,
    currentSection: sections[currentHeroIndex],
  };
};
