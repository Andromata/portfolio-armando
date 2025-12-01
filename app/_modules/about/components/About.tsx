"use client";
import { useTranslations } from "next-intl";
import AnimatedText from "../../animatedText/components/AnimatedText";
import CardWithShape from "@/app/components/CardWithShape";
import { Inter } from "next/font/google";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useParallax } from "@/hooks/UseParallax";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
});

const About = () => {
  const tAbout = useTranslations("default.about");
  useParallax({
    triggerContainer: "#about-section",
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#img-circle-frame",
    initialPosition: { y: 1000, x: -100 },
    finalPosition: { y: 50, x: 0 },
  });

  useParallax({
    triggerContainer: "#about-section",
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#img-circle",
    initialPosition: { yPercent: 10 },
    finalPosition: { yPercent: -10 },
  });

  return (
    <div className="h-[100svh] bg-white">
      <CardWithShape id="about-section" className="bg-black relative h-full">
        <div className="flex flex-col items-center gap-4">
          <AnimatedText
            containerId="#about-section"
            className={`leading-[40px] ${inter.className}`}
          >
            {tAbout("description")}
          </AnimatedText>
          <div
            id="img-circle-frame"
            className="
            w-[200vw] aspect-square rounded-full bg-white absolute z-0
            md:w-[50vw]
            "/>
          <div className="h-[200px] w-[400px] md:h-[5000px] md:w-[1000px] relative z-10">
            <img id="img-circle" src="autoretrato.png" alt="Profile" />
          </div>
        </div>
      </CardWithShape>
    </div>
  );
};

export default About;
