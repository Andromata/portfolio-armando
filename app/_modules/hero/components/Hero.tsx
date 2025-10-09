import { useRef } from "react";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { Manrope } from "next/font/google";
import { useHeroAnimation } from "../hooks";
import styles from './Hero.module.css';
import NotchWrapper from "./NotchWrapper";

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
      ref: heroFirstRef,
    },
    {
      index: 1,
      id: 'development',
      title: t('development.title'),
      description: t('development.description'),
      video: 'coding.mp4',
      ref: heroSecondRef,
    },
    {
      index: 2,
      id: 'branding',
      title: t('branding.title'),
      description: t('branding.description'),
      image: '/connect.jpg',
      ref: heroThirdRef,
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
              <div className="absolute top-0 left-0 w-full h-full">
                {section.image && <img id={section.id + '-img'} src={section.image} alt={section.description} />}
                {section.video && <video id={section.id + '-video'} src={section.video} autoPlay loop muted playsInline className="object-cover w-full h-full" style={{ filter: 'brightness(5)' }} />}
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
