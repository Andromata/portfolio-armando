"use client";

import styles from "./TechStack.module.css";

const TechStack = () => {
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
      className="flex justify-center items-center bg-background px-4 py-[5rem]"
    >
      <div className={styles.skillsGrid}>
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

export default TechStack;
