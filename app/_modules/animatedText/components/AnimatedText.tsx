"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import styles from "./AnimatedText.module.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface AnimatedTextProps {
  children: React.ReactNode;
  twoPhase?: boolean;
  containerId?: string;
  className?: string;
}

const AnimatedText = ({
  children,
  containerId,
  className,
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const element = textRef.current;
    if (!element) return;

    element.setAttribute("data-text", element.textContent?.trim() || "");

    ScrollTrigger.create({
      trigger: containerId,
      start: "top 50%",
      end: "top 30%",
      scrub: 1,
      pinSpacing: false,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 100);
        element.style.setProperty("--clip-value", `${clipValue}%`);
      },
    });
  }, []);

  return (
    <h1 ref={textRef} className={`${styles.animatedText} ${className}`}>
      {children}
    </h1>
  );
};

export default AnimatedText;
