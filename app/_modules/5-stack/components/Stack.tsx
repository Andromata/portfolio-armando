"use client";

import { useRef, useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiFigma,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSequelize,
  SiNewrelic,
  SiGit,
  SiJest,
  SiDocker,
  SiOpenai,
  SiClaude,
  SiGooglegemini,
  SiVercel,
  SiStorybook,
  SiServerless,
  SiNpm,
  SiCoder,
  SiGithub,
  SiJenkins,
  SiCypress,
  SiKubernetes,
  SiFramer,
  SiTailwindcss,
  SiSass,
} from "react-icons/si";
import {
  FaMobileAlt,
  FaUsers,
  FaUserPlus,
  FaUserFriends,
  FaGraduationCap,
  FaLanguage,
  FaRobot,
  FaMagic,
  FaCode,
  FaTerminal,
  FaServer,
  FaSitemap,
  FaPalette,
  FaRuler,
  FaCubes,
} from "react-icons/fa";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import styles from "./Stack.module.css";
import AnimatedOverlay from "@/app/gsap-components/AnimatedOverlay";
import HoverTextReveal, { HoverTextRevealItem } from "../../9-new/TextAnimation";
import { IconType } from "react-icons";
import LottieIcon from "@/app/components/icons/Lottie";

type Tool = {
  label: string;
  icon: IconType | React.ComponentType<{ size?: number; color?: string; className?: string }>;
  iconColor: string;
};

type StackCategory = {
  titleKey: string;
  tools: Tool[];
};

const Stack = () => {
  const tStack = useTranslations("stack.categories");
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const stackCategories: StackCategory[] = [
    {
      titleKey: "frontend",
      tools: [
        { icon: SiReact, iconColor: "#D9D9D9", label: "React" },
        { icon: SiNextdotjs, iconColor: "#D9D9D9", label: "Next.js" },
        { icon: SiTypescript, iconColor: "#D9D9D9", label: "TypeScript" },
        { icon: SiRedux, iconColor: "#D9D9D9", label: "Redux" },
        { icon: SiNpm, iconColor: "#D9D9D9", label: "Zustand" },
        { icon: SiStorybook, iconColor: "#D9D9D9", label: "Storybook" },
        { icon: FaServer, iconColor: "#D9D9D9", label: "Server-Side Rendering" },
        { icon: FaSitemap, iconColor: "#D9D9D9", label: "Scalable Architecture" },
      ],
    },
    {
      titleKey: "uxui",
      tools: [
        { icon: SiFigma, iconColor: "#D9D9D9", label: "Figma" },
        { icon: FaPalette, iconColor: "#D9D9D9", label: "Design System" },
        { icon: SiTailwindcss, iconColor: "#D9D9D9", label: "Tailwind" },
        { icon: SiSass, iconColor: "#D9D9D9", label: "SASS" },
        { icon: FaMobileAlt, iconColor: "#D9D9D9", label: "Responsive" },
        { icon: FaRuler, iconColor: "#D9D9D9", label: "Pixel Perfect" },
        { icon: FaCubes, iconColor: "#D9D9D9", label: "BEM" },
        { icon: SiGreensock, iconColor: "#D9D9D9", label: "GSAP" },
        { icon: SiFramer, iconColor: "#D9D9D9", label: "Framer Motion" },
        { icon: LottieIcon, iconColor: "#D9D9D9", label: "Lottie" },
      ],
    },
    {
      titleKey: "backend",
      tools: [
        { icon: SiNodedotjs, iconColor: "#D9D9D9", label: "Node.js" },
        { icon: SiExpress, iconColor: "#D9D9D9", label: "Express" },
        { icon: SiPostgresql, iconColor: "#D9D9D9", label: "PostgreSQL" },
        { icon: SiSequelize, iconColor: "#D9D9D9", label: "Sequelize" },
        { icon: FaCode, iconColor: "#D9D9D9", label: "API" },
        { icon: SiNewrelic, iconColor: "#D9D9D9", label: "Monitoring" },
      ],
    },
    {
      titleKey: "engineering",
      tools: [
        { icon: SiGit, iconColor: "#D9D9D9", label: "Git" },
        { icon: HiChatBubbleLeftRight, iconColor: "#D9D9D9", label: "Reviews" },
        { icon: SiJest, iconColor: "#D9D9D9", label: "Jest" },
        { icon: SiCypress, iconColor: "#D9D9D9", label: "Cypress" },
        { icon: SiDocker, iconColor: "#D9D9D9", label: "Docker" },
        { icon: SiJenkins, iconColor: "#D9D9D9", label: "Jenkins" },
      ],
    },
    {
      titleKey: "ai",
      tools: [
        { icon: SiOpenai, iconColor: "#D9D9D9", label: "ChatGPT" },
        { icon: SiClaude, iconColor: "#D9D9D9", label: "Claude" },
        { icon: FaRobot, iconColor: "#D9D9D9", label: "Cursor" },
        { icon: FaMagic, iconColor: "#D9D9D9", label: "Agents" },
        { icon: SiGooglegemini, iconColor: "#D9D9D9", label: "Gemini" },
        { icon: FaTerminal, iconColor: "#D9D9D9", label: "CLI" },
        { icon: SiVercel, iconColor: "#D9D9D9", label: "v0" },
      ],
    },
    {
      titleKey: "leadership",
      tools: [
        { icon: FaUsers, iconColor: "#191a23", label: "Leadership" },
        { icon: FaUserPlus, iconColor: "#D9D9D9", label: "Hiring" },
        { icon: FaUserFriends, iconColor: "#D9D9D9", label: "Collaboration" },
        { icon: FaGraduationCap, iconColor: "#D9D9D9", label: "Mentoring" },
      ],
    },
  ];

  const activeCategory = stackCategories[activeIndex];

  // Convertir los tools al formato de HoverTextRevealItem
  const hoverTextRevealItems = useMemo<HoverTextRevealItem[]>(() => {
    return activeCategory.tools.map((tool) => ({
      icon: tool.icon,
      iconColor: tool.iconColor,
      label: tool.label,
    }));
  }, [activeIndex]);

  return (
    <section
      id="techstack-section"
      ref={sectionRef}
      className="relative flex flex-col justify-center items-center bg-secondary sm:rounded-tl-[100px] sm:rounded-tr-[100px] md:rounded-tl-[300px] md:rounded-tr-[300px]  px-4 py-[5rem] overflow-hidden gap-8"
    >
      <AnimatedOverlay
        containerRef={sectionRef}
        bgColor="bg-secondary"
        zIndex="z-10"
      />

      {/* Sección 1: Pills (categorías) */}
      <div className={`${styles.pills} relative z-20 mb-8`}>
        {stackCategories.map((cat, i) => (
          <button
            key={cat.titleKey}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-pressed={activeIndex === i}
            className={`${styles.pill} ${activeIndex === i ? styles.pillActive : ""}`}
          >
            {tStack(cat.titleKey)}
          </button>
        ))}
      </div>

      {/* Sección 2: Card activa con HoverTextReveal */}
      <div className="w-full">
        <HoverTextReveal
          items={hoverTextRevealItems}
          defaultText={tStack(activeCategory.titleKey)}
          iconSize={48}
          iconHoverScale={1.15}
          breakpoint={640}
          animationDuration={{
            icon: 0.3,
            text: 0.6,
          }}
          staggerDelay={0.02}
        />
      </div>
    </section>
  );
};

export default Stack;
