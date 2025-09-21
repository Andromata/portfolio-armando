"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useMenu } from "../_context";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export const MenuButton = () => {
  const { isOpen, toggleMenu } = useMenu();
  const line1 = useRef<HTMLDivElement>(null);
  const line2 = useRef<HTMLDivElement>(null);
  const line3 = useRef<HTMLDivElement>(null);
  const tl = useRef<GSAPTimeline | null>(null);

  useGSAP(() => {
    if (!line1.current || !line2.current || !line3.current) return;

    if (!tl.current) {
      tl.current = gsap.timeline({ paused: true });

      // Transformamos las líneas en cruz
      tl.current.to(line1.current, { rotation: 45, y: 8, duration: 0.3, transformOrigin: "center center" }, 0);
      tl.current.to(line2.current, { opacity: 0, duration: 0.3 }, 0);
      tl.current.to(line3.current, { rotation: -45, y: -8, duration: 0.3, transformOrigin: "center center" }, 0);
    }

    if (isOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isOpen]);

  return (
    <div className="fixed top-10 right-10 [perspective:100px] z-50">
    <Button
      className="relative flex flex-col justify-center items-center gap-1 w-10 h-10 p-2 cursor-pointer
               transform transition-all duration-300
               "
      variant="text"
      size="icon"
      onClick={toggleMenu}
      aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
    >
      <div
        ref={line1}
        className="bg-white w-6 h-0.5 rounded"
        style={{ transformOrigin: "left center", rotate: "-10deg" }}
      />
      <div ref={line2} className="bg-white w-6 h-0.5 rounded" />
      <div
        ref={line3}
        className="bg-white w-6 h-0.5 rounded"
        style={{ transformOrigin: "left center", rotate: "10deg" }}
      />
    </Button>
  </div>
  
  );
};
