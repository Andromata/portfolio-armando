"use client"
import gsap from "gsap"
import { useRef } from "react";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";
import TextPlugin from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";


export const GsapProvider = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip, TextPlugin, useGSAP, SplitText);
    gsap.config({ force3D: true });
    ScrollTrigger.normalizeScroll(true);
    ScrollTrigger.config({ ignoreMobileResize: true })
    
    const smoother = ScrollSmoother.create({
      wrapper: containerRef.current,
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
    
    // Hacer el smoother accesible globalmente
    if (smoother) {
      (window as any).ScrollSmoother = { get: () => smoother };
    }
    
    return () => {
      smoother?.kill();
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} id="smooth-wrapper">
      <div id="smooth-content">
        {children}
      </div>
    </div>
  );
};
