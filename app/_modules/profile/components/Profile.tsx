"use client";
import { useTranslations } from "next-intl";
import AnimatedText from "../../animatedText/components/AnimatedText";
import { useParallax } from "@/hooks/UseParallax";

const Profile = () => {
  const tAbout = useTranslations("default.about");
  useParallax({
    triggerContainer: "#profile-section",
    start: "top bottom",
    end: "bottom top",
    parallaxTarget: "#img-circle-frame",
    initialPosition: { y: 10, xPercent: -30 },
    finalPosition: { y: -200, xPercent: 30 },
  });

  useParallax({
    triggerContainer: "#profile-section",
    start: "top bottom",
    end: "bottom 30%",
    parallaxTarget: "#portrait-image",
    initialPosition: { yPercent: 30 },
    finalPosition: { yPercent: 0 },
  });

  return (
    <div className="bg-background h-[80dvh]">
      <div
        id="profile-section"
        className="h-full relative rounded-br-[300px] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(335deg,rgba(230, 57, 70, 1) 0%, rgba(143, 36, 45, 1) 8%, rgba(69, 12, 12, 1) 19%, rgba(25, 26, 35, 1) 33%)",
        }}
      >
        <AnimatedText
          containerId="#profile-section"
          className="font-space text-space-p"
        >
          Angel, a creative who fuses design and development to build authentic
          digital experiences that bridge bold visuals with cutting-edge tech.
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

export default Profile;
