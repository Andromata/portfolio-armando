"use client";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useTranslations } from "next-intl";

const About = () => {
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
            trigger: "#about-container",
            scrub: 1.5,
            start: "top 50%",
            end: "bottom 50%",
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
        trigger: "#about-section",
        start: "top 60%",
        end: "top 20%",
        scrub: 3,
      },
    });
  }, []);

  return (
    <section
      id="about-container"
      className="flex justify-center items-center bg-background h-[80dvh]"
    >
      <div id="about-section" className="relative w-full">
        <div className="flex flex-col gap-4 justify-center items-center text-black p-[1rem] md:p-[2rem] md:w-1/2 md:mx-auto">
          <div className="flex flex-row justify-space-between w-full gap-2 mt-4">
            <span
              className={`font-space w-full text-left text-sm`}
            >
              2026
            </span>
            <span
              className={`font-space w-full text-right text-sm`}
            >
              {tWebDesign("category")}
            </span>
          </div>

          <span
            id="introduction-text-intro"
            className="font-space text-space-h4 text-center mt-3"
          >
            {tWebDesign("intro")}
          </span>
          <span
            id="introduction-text-description"
            className="font-space text-space-p text-center"
            dangerouslySetInnerHTML={{ __html: tWebDesign.raw("description") }}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
