"use client";
import { useRef, useEffect } from "react";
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
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  // Actualizar data-text cuando cambie el children
  useEffect(() => {
    const element = textRef.current;
    if (!element) return;
    element.setAttribute("data-text", element.textContent?.trim() || "");
  }, [children]);

  useGSAP(() => {
    const element = textRef.current;
    if (!element || !containerId) return;

    // Verificar que el elemento del containerId existe antes de crear ScrollTrigger
    const triggerElement = document.querySelector(containerId);
    if (!triggerElement) {
      console.warn(`Element not found: ${containerId}`);
      return;
    }

    // Limpiar ScrollTrigger previo si existe
    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.kill();
    }

    // Crear nuevo ScrollTrigger
    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: containerId,
      start: "top 70%",
      end: "top 30%",
      scrub: 1,
      pinSpacing: false,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 100);
        element.style.setProperty("--clip-value", `${clipValue}%`);
      },
    });

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
    };
  }, [containerId]);

  return (
    <h1 ref={textRef} className={`${styles.animatedText} ${className}`}>
      {children}
    </h1>
  );
};

export default AnimatedText;
