"use client";
import { useTranslations } from "next-intl";
import AnimatedText from "../../animatedText/components/AnimatedText";
import { useParallax } from "@/hooks/UseParallax";
import { useRef } from "react";

const Profile = () => {
  const tAbout = useTranslations("default.about");
  const introContainer = useRef<HTMLDivElement>(null);

  useParallax({
    triggerContainer: introContainer,
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#portrait-image",
    initialPosition: { yPercent: 0 },
    finalPosition: { yPercent: -10 },
  });

  return (
    <section className="bg-background h-[50dvh]" ref={introContainer} id="profile-container">
      <div
        id="profile-section"
        className="h-full relative rounded-br-[300px] md:rounded-bl-[300px]  overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(335deg,rgba(230, 57, 70, 1) 0%, rgba(143, 36, 45, 1) 8%, rgba(69, 12, 12, 1) 19%, rgba(25, 26, 35, 1) 33%)",
        }}
      >
        <AnimatedText
          containerId="#profile-section"
          className="font-space text-space-p mb-[200px]"
        >
          {tAbout("description")}
        </AnimatedText>
        <img
          id="portrait-image"
          src="/autoretrato.png"
          alt="Armando"
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-full h-full md:w-[150%] md:h-[120%] object-contain z-10"
        />
      </div>
    </section>
  );
};

export default Profile;
