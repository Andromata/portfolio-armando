import { useGSAP } from "@gsap/react";
import { useMenu } from "../_context";
import { useRef } from "react";
import MenuLinks from "./MenuLinks";
import gsap from "gsap";

export const FullScreenMenu = () => {
  const { isOpen } = useMenu();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const tl = useRef<GSAPTimeline | null>(null);

  useGSAP(() => {
    if (!sidebarRef.current) return;

    if (!tl.current) {
      tl.current = gsap.timeline({ paused: true });

      // Estado inicial: fuera de pantalla a la derecha
      gsap.set(sidebarRef.current, { x: "100%" });

      // Sidebar entrando
      tl.current.to(sidebarRef.current, {
        x: "0%",
        duration: 0.6,
        ease: "power3.out",
      });
    }

    if (isOpen) tl.current.play();
    else tl.current.reverse();
  }, [isOpen]);

  return (
    <div>
      <div
        ref={sidebarRef}
        className="
          fixed top-0 right-0 h-[100dvh] w-[300px] 
          bg-white/20 backdrop-blur-md
          shadow-lg z-45 p-6
          text-white
          will-change-transform
          translate-x-full
        "
      >
        <MenuLinks />
      </div>
    </div>
  );
};
