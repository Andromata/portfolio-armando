"use client";
import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import styles from "./AnimatedText.module.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedTextProps {
  children: React.ReactNode;
  twoPhase?: boolean;
  containerId?: string;
  className?: string;
  /** Rendered element. Defaults to h1 for backwards compatibility. */
  as?: "h1" | "h2" | "p";
}

const AnimatedText = ({
  children,
  containerId,
  className,
  as: Tag = "h1",
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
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

    // Reduced motion: show the highlighted text without the scroll-linked reveal.
    if (prefersReducedMotion()) {
      element.style.setProperty("--clip-value", "0%");
      return;
    }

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
    <Tag ref={textRef} className={`${styles.animatedText} ${className}`}>
      {children}
    </Tag>
  );
};

export default AnimatedText;
