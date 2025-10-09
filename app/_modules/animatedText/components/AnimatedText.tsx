'use client'
import { useRef } from "react"
import { useGSAP } from "@gsap/react";
import { createClipRevealAnimation, createClipRevealTwoPhaseAnimation } from "../utils";
import styles from "./AnimatedText.module.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

interface AnimatedTextProps {
  children: React.ReactNode;
  twoPhase?: boolean; 
  containerId?: string;
}

const AnimatedText = ({ children, containerId }: AnimatedTextProps) => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const element = textRef.current;
    if (!element) return;

    element.setAttribute("data-text", element.textContent?.trim() || "");
    ScrollTrigger.create({
      trigger: containerId,
      start: "top 50%",
      end: "top top",
      scrub: 1,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 50);
        element.style.setProperty("--clip-value", `${clipValue}%`);
      }
    });

    ScrollTrigger.create({
      trigger: containerId,
      start: "top top",
      end: `+=${window.innerHeight * 1}`,
      pin: true,
      scrub: 1,
      pinSpacing: false,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 100);
        console.log(clipValue, 'clipValue');
        element.style.setProperty("--clip-value", `${clipValue - 50}%`);
      }
    });

  }, []);
  

  return (
    <h1 ref={textRef} className={styles.animatedText}>
      {children}
    </h1>
  )
};

export default AnimatedText;