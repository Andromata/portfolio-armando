"use client";
import styles from "./Introduction.module.css";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { Share_Tech_Mono, Manrope } from "next/font/google";
import gsap from "gsap";
import { useTranslations } from "next-intl";

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-share-tech-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

const Introduction = () => {
  const tWebDesign = useTranslations("webDesign");
  useGSAP(() => {
    SplitText.create("#introduction-text-intro", {
      type: "words,lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      onSplit: (instance) => {
        return gsap.from(instance.lines, {
          yPercent: 120,
          stagger: 0.1,
          scrollTrigger: {
            trigger: "#introduction-section",
            scrub: 1.5,
            start: "top 70%",
            end: "bottom 90%",
          },
        });
      },
    });

    // Establecer estado inicial
    gsap.set("#introduction-text-description", { opacity: 0 });

    // Animar durante el scroll
    gsap.to("#introduction-text-description", {
      opacity: 1,
      scrollTrigger: {
        trigger: "#introduction-section",
        start: "top 70%",
        end: "top 20%",
        scrub: 3,
      },
    });
  }, []);

  return (
    <section
      id="introduction-container"
      className="flex justify-center items-start bg-background"
    >
      <div id="introduction-section" className="relative w-full">
        <div className="flex flex-col gap-4 justify-center items-center text-black p-[1rem] md:p-[2rem] md:w-1/2 md:mx-auto">
          <div className="flex flex-row justify-space-between w-full gap-2 mt-4">
            <span
              className={`${shareTechMono.className} w-full text-left text-sm`}
            >
              2025
            </span>
            <span
              className={`${shareTechMono.className} w-full text-right text-sm`}
            >
              Web Design
            </span>
          </div>

          <span
            id="introduction-text-intro"
            className="font-space text-space-h4 text-center mt-3"
          >
            I'm drawn to find meaning in visuals, to shaping ideas that speak
            without words, and to crafting digital moments that feel human, not
            just functional
          </span>
          <span
            id="introduction-text-description"
            className="font-space text-space-p text-center"
          >
            I'm a Frontend Developer with over 5 years of experience working
            with React and Next.js. I've collaborated with teams from Mercado
            Libre and DuxSoftware, turning concepts into fast, engaging
            interfaces. Blending my background in graphic design with motion
            tools like Framer Motion, GSAP, and Lottie, I aim to create
            experiences that feel as good as they look.
          </span>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
