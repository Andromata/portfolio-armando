"use client";
import { useTranslations } from "next-intl";
import AnimatedText from "../../animatedText/components/AnimatedText";
import { useParallax } from "@/hooks/UseParallax";

const Profile = () => {
  const tAbout = useTranslations("default.about");

  useParallax({
    triggerContainer: "#profile-section",
    start: "top 50%",
    end: "+=200%",
    parallaxTarget: "#img-circle-frame",
    initialPosition: { y: 10, xPercent: -30 },
    finalPosition: { y: -200, xPercent: 30 },
  });

  useParallax({
    triggerContainer: "#profile-section",
    start: "top 50%",
    end: "+=200%",
    parallaxTarget: "#portrait-image",
    initialPosition: { yPercent: -5 },
    finalPosition: { yPercent: 30 },
  });

  return (
    <div className="bg-background h-[80dvh]" id="profile-section">
      <div
        className="h-full relative rounded-br-[300px] sm:rounded-br-[700px] md:rounded-br-[1200px] md:rounded-bl-[1200px] overflow-hidden"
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
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-full h-full max-w-[1200px] max-h-[1200px] object-contain z-10"
        />
        <div
          id="img-circle-frame"
          className="absolute w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] aspect-square rounded-full bg-background z-0 bottom-[-100px]"
        />
      </div>
    </div>
  );
};

export default Profile;
