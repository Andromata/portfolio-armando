import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { Manrope } from "next/font/google";
import { useHeroAnimation } from "../hooks";
import styles from './Hero.module.css';
import NotchWrapper from "./NotchWrapper";
import { HeroDesign, HeroDevelopment, HeroBranding } from "./HerosContent";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const Hero = () => {
  const heroFirstRef = useRef<HTMLDivElement>(null);
  const heroSecondRef = useRef<HTMLDivElement>(null);
  const heroThirdRef = useRef<HTMLDivElement>(null);

  const t = useTranslations('default.nav')

  const sections = [
    {
      index: 0,
      id: 'design',
      title: t('design.title'),
      description: t('design.description'),
      image: '/hero-1-mq.gif',
      component: <HeroDesign />,
      ref: heroFirstRef,
      style: {
        background: '#433896',
        backgroundGradient: 'linear-gradient(-45deg,rgba(67, 56, 150, 1) 0%, rgba(92, 164, 122, 1) 100%)',
      }
    },
    {
      index: 1,
      id: 'development',
      title: t('development.title'),
      description: t('development.description'),
      component: <HeroDevelopment />,
      ref: heroSecondRef,
      style: {
        background: '#B0FAF7',
        backgroundGradient: 'linear-gradient(-45deg,rgba(176, 250, 247, 1) 0%, rgba(212, 152, 168, 1) 100%)',
      }
    },
    {
      index: 2,
      id: 'branding',
      title: t('branding.title'),
      description: t('branding.description'),
      component: <HeroBranding />,
      ref: heroThirdRef,
      style: {
        background: '#433896',
        backgroundGradient: 'linear-gradient(-45deg,rgba(67, 56, 150, 1) 0%, rgba(212, 152, 168, 1) 100%)',
      }
    },
  ];

  const {
    currentSection,
    setIsAnimating,
    initializeHero,
    goNext,
    goPrev,
  } = useHeroAnimation({ sections });

  useGSAP(() => {
    const tl = gsap.timeline();
    initializeHero({ tl });
    setIsAnimating(false);
  }, []);

  return (
    <div id="hero-section" className={styles.heroContainer}>
      <NotchWrapper goPrev={goPrev} goNext={goNext}>
        {sections.map((section) => {
          const zIndex = (sections.length - section.index) * -1;
          return (
            <div key={section.id} className={`${styles.hero} ${styles.closedHero}`} ref={section.ref}>
              <div className={`${styles.gradientContainer} absolute top-0 left-0 w-full h-full`} style={{ background: section.style.backgroundGradient }}>
                {section.component}
              </div>
            </div>
          )
        })}

        <h1 id="hero-title" className={`${styles.heroTitle} ${manrope.className}`} >
          {currentSection.title}
        </h1>

        <span id="hero-description" className={`${styles.heroDescription} ${manrope.className}`} >
          {currentSection.description}
        </span>

      </NotchWrapper>
    </div>
  );
};

export default Hero;
