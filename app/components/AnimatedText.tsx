'use client'
import { useRef } from "react"
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const AnimatedText = ({ className, children }: { className: string, children: React.ReactNode }) => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!textRef.current) return

    const el = textRef.current
    el.setAttribute("data-text", el.textContent?.trim() || "")

    ScrollTrigger.create({
      trigger: el,
      start: "top 50%",
      end: "bottom 50%",
      scrub: 1,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 100);
        el.style.setProperty("--clip-value", `${clipValue}%`);
      }
    })
  }, []);


  return (
    <h1 ref={textRef} className={className}>
      {children}
    </h1>
  )
};

export default AnimatedText;