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
    initialPosition: { yPercent: -20, xPercent: 20 },
    finalPosition: { yPercent: 10, xPercent: 0 },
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
    <div className="h-[70svh] bg-white">
      <CardWithShape id="about-section" className="bg-black relative">
        <div className="flex flex-col items-center gap-4">
          <AnimatedText
            containerId="#about-section"
            className={`mt-8 leading-[40px] ${inter.className}`}
          >
            {tAbout("description")}
          </AnimatedText>
          <div
            id="img-circle-frame"
            className="w-[1000px] h-[1000px] md:w-[800px] md:h-[800px] rounded-full bg-white absolute bottom-[-700px] left-[-100px] md:bottom-[-500px] md:left-[500px] z-0"
          />
          <div className="h-[200px] w-[400px] md:h-[5000px] md:w-[1000px] relative z-10">
            <img id="img-circle" src="autoretrato.png" alt="Profile" />
          </div>
        </div>
      </CardWithShape>
    </div>
  );
};

export default About;
