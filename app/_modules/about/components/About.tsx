"use client";
import { useTranslations } from "next-intl";
import AnimatedText from "../../animatedText/components/AnimatedText";
import CardWithShape from "@/app/components/CardWithShape";
import { useParallax } from "@/hooks/UseParallax";

const About = () => {
  const tAbout = useTranslations("default.about");
  useParallax({
    triggerContainer: "#about-section",
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#img-circle-frame",
    initialPosition: { y: 10, xPercent: -30 },
    finalPosition: { y: -200, xPercent: 30 },
  });

  useParallax({
    triggerContainer: "#about-section",
    start: "top bottom",
    end: "bottom 30%",
    parallaxTarget: "#portrait-image",
    initialPosition: { yPercent: 30 },
    finalPosition: { yPercent: 0 },
  });

  return (
    <div className="bg-background h-[60svh]">
      <div
        id="about-section"
        className="h-full relative rounded-br-[300px] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(335deg,rgba(230, 57, 70, 1) 0%, rgba(143, 36, 45, 1) 8%, rgba(69, 12, 12, 1) 19%, rgba(25, 26, 35, 1) 33%)",
        }}
      >
        <AnimatedText
          containerId="#about-section"
          className={`font-space text-space-p`}
        >
          {tAbout("description")}
        </AnimatedText>
        <img
          id="portrait-image"
          src="/autoretrato.png"
          alt="Armando"
          className="absolute w-full h-full object-contain z-10"
        />
        <div
          id="img-circle-frame"
          className="absolute w-[250px] h-[250px] aspect-square rounded-full bg-background z-0 bottom-[-100px]"
        />
      </div>
    </div>
  );
};

export default About;
