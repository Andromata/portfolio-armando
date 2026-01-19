"use client";

import { useRef } from "react";
import styles from "./Stack.module.css";
import AnimatedOverlay from "@/app/gsap-components/AnimatedOverlay";

const Stack = () => {

  const sectionRef = useRef<HTMLDivElement>(null);
  const skills = [
    { name: "React", icon: "/skills/logo-react.svg" },
    { name: "Next.js", icon: "/skills/nextjs.svg" },
    { name: "GSAP", icon: "/skills/GSAP.svg" },
    { name: "Lottie", icon: "/skills/Lottie.svg" },
    { name: "Figma", icon: "/skills/figma.svg" },
    { name: "Illustrator", icon: "/skills/illustrator.svg" },
    { name: "Photoshop", icon: "/skills/photoshop.svg" },
  ];

  return (
    <section
      id="techstack-section"
      ref={sectionRef}
      className="relative flex flex-col justify-center items-center bg-background px-4 py-[5rem] overflow-hidden"
    >
      <AnimatedOverlay
        containerRef={sectionRef}
        bgColor="bg-secondary"
        zIndex="z-10"
      />
      <div className={`${styles.skillsGrid} relative z-20`}>
        {skills.map((skill, index) => (
          <div key={index} className="flex justify-center items-center">
            <img
              src={skill.icon}
              alt={skill.name}
              className={styles.skillIcon}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
