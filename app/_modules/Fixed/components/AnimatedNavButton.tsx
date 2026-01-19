"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

interface AnimatedNavButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
}

const AnimatedNavButton = ({ text, onClick, className = "" }: AnimatedNavButtonProps) => {
  const navItemRef = useRef<HTMLButtonElement>(null);
  const primaryLabelRef = useRef<HTMLHeadingElement>(null);
  const secondaryLabelRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const navItem = navItemRef.current;
    const navLabelPrimary = primaryLabelRef.current;
    const navLabelSecondary = secondaryLabelRef.current;

    if (!navItem || !navLabelPrimary || !navLabelSecondary) return;

    const splitTextPrimary = new SplitText(navLabelPrimary, { type: "chars" });
    const splitTextSecondary = new SplitText(navLabelSecondary, { type: "chars" });

    splitTextPrimary.chars.forEach((char) => {
      char.classList.add("letter");
    });

    splitTextSecondary.chars.forEach((char) => {
      char.classList.add("letter");
    });

    const primaryLetters = navLabelPrimary.querySelectorAll(".letter");
    const secondaryLetters = navLabelSecondary.querySelectorAll(".letter");

    gsap.set(primaryLetters, { y: "0%" });
    gsap.set(secondaryLetters, { y: "100%" });

    const handleMouseEnter = () => {
      gsap.to(primaryLetters, {
        y: "-100%",
        duration: 0.5,
        ease: "power4.out",
        stagger: {
          each: 0.025,
          from: "center"
        }
      });
      gsap.to(secondaryLetters, {
        y: "-100%",
        duration: 0.5,
        ease: "power4.out",
        stagger: {
          each: 0.025,
          from: "center"
        }
      });
    };

    const handleMouseLeave = () => {
      gsap.to(primaryLetters, {
        y: "0%",
        duration: 0.5,
        ease: "power4.in",
        stagger: {
          each: 0.025,
          from: "center"
        }
      });

      gsap.to(secondaryLetters, {
        y: "100%",
        duration: 0.5,
        ease: "power4.in",
        stagger: {
          each: 0.025,
          from: "center"
        }
      });
    };

    navItem.addEventListener("mouseenter", handleMouseEnter);
    navItem.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      navItem.removeEventListener("mouseenter", handleMouseEnter);
      navItem.removeEventListener("mouseleave", handleMouseLeave);

      // Limpiar SplitText
      if (splitTextPrimary.chars) {
        splitTextPrimary.revert();
      }
      if (splitTextSecondary.chars) {
        splitTextSecondary.revert();
      }
    };
  }, [text]);

  return (
    <button
      ref={navItemRef}
      className={`nav-item ${className}`}
      onClick={onClick}
    >
      <h1 ref={primaryLabelRef} className="nav-label nav-label--primary">
        {text}
      </h1>
      <h1 ref={secondaryLabelRef} className="nav-label nav-label--secondary">
        {text}
      </h1>
    </button>
  );
};

export default AnimatedNavButton;

