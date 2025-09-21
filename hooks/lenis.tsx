"use client"
import { useRef, useEffect } from "react";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LenisProvider = ({ children }: { children: React.ReactNode }) => {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    let frameId: number

    const rafLoop = (time: number) => {
      lenisRef.current?.lenis?.raf(time);
      frameId = requestAnimationFrame(rafLoop);
    };

    frameId = requestAnimationFrame(rafLoop);

    const lenis = lenisRef.current?.lenis;
    if (!lenis) return

    // cada vez que Lenis scrollea, actualizamos GSAP
    lenis.on("scroll", ScrollTrigger.update)

    // Proxy para que GSAP use Lenis como scroller
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        return arguments.length
          ? lenis.scrollTo(value as string | number | HTMLElement)
          : lenis.scroll
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      }
    });

    const handleRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", handleRefresh);
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(frameId);
      lenis.off("scroll", ScrollTrigger.update);
      ScrollTrigger.removeEventListener("refresh", handleRefresh);
    };
  }, []);

  return (
    <ReactLenis root ref={lenisRef} options={{ lerp: 0.05, autoRaf: false }}>
      {children}
    </ReactLenis>
  )
}

export default LenisProvider;