import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { Kode_Mono } from "next/font/google";
import { useHeroAnimation } from "../hooks";
import styles from "./Hero.module.css";
import NotchWrapper from "./NotchWrapper";
import { HeroDesign, HeroDevelopment, HeroBranding } from "./HerosContent";
import { HeroDesignText, HeroDevelopmentText } from "./HeroTexts";

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

const Hero = () => {
  const heroFirstRef = useRef<HTMLDivElement>(null);
  const heroSecondRef = useRef<HTMLDivElement>(null);
  const heroThirdRef = useRef<HTMLDivElement>(null);

  const t = useTranslations("default.nav");

  const sections = [
    {
      index: 0,
      id: "design",
      title: t("design.title"),
      description: t("design.description"),
      image: "/hero-1-mq.gif",
      component: <HeroDesign />,
      text: <HeroDesignText />,
      ref: heroFirstRef,
      style: {
        backgroundImage: "url('/gradient-green.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      },
    },
    {
      index: 1,
      id: "development",
      title: t("development.title"),
      description: t("development.description"),
      component: <HeroDevelopment />,
      text: <HeroDevelopmentText />,
      ref: heroSecondRef,
      style: {
        backgroundImage: "url('/gradient-blue.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      },
    },
    // {
    //   index: 2,
    //   id: 'branding',
    //   title: t('branding.title'),
    //   description: t('branding.description'),
    //   component: <HeroBranding />,
    //   ref: heroThirdRef,
    //   style: {
    //     background: '#433896',
    //     backgroundGradient: 'linear-gradient(-45deg,rgba(67, 56, 150, 1) 0%, rgba(212, 152, 168, 1) 100%)',
    //   }
    // },
  ];

  const { currentSection, setIsAnimating, initializeHero, goNext, goPrev } =
    useHeroAnimation({ sections });

  useGSAP(() => {
    const tl = gsap.timeline();
    initializeHero({ tl });
    setIsAnimating(false);
  }, []);

  return (
    <div id="hero-section" className={styles.heroContainer}>
      <NotchWrapper goPrev={goPrev} goNext={goNext}>
        {sections.map((section) => {
          return (
            <div
              key={section.id}
              className={`${styles.hero} ${styles.closedHero}`}
              ref={section.ref}
            >
              <div
                className={`absolute top-0 left-0 w-full h-full bg-white`}
                // style={section.style}
              >
                {/* {section.component} */}
              </div>
              <div className={`absolute top-0 left-0 w-full h-full`}>
                {section.text}
              </div>
            </div>
          );
        })}
      </NotchWrapper>
    </div>
  );
};

export default Hero;
