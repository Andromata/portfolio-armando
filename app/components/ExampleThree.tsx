import { useRef, useState } from "react";
import gsap from "gsap";

const ExampleThree = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLParagraphElement>(null);
  const closeRef = useRef<HTMLParagraphElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);

  const animateMenuToggle = (isOpening: boolean) => {
    gsap.from(isOpening ? openRef.current : closeRef.current, {
      x: isOpening ? -5 : 5,
      y: isOpening ? -10 : 10,
      rotation: isOpening ? -5 : 5,
      opacity: 0,
      delay: 0.25,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(isOpening ? closeRef.current : openRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 0.5,
      delay: 0.5,
      ease: "power2.out",
    });
  };

  const openMenu = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(true);

    gsap.to(menuContentRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.25,
      ease: "power4.inOut",
    });

    gsap.to(menuOverlayRef.current, {
      clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(true);
        setIsAnimating(false);
      },
    });
  };

  const closeMenu = () => {
    if (isAnimating || !isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(false);

    gsap.to(menuContentRef.current, {
      rotation: -15,
      x: -100,
      y: -100,
      scale: 1.5,
      opacity: 0.25,
      duration: 1.25,
      ease: "power4.inOut",
    });

    gsap.to(menuOverlayRef.current, {
      clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(false);
        setIsAnimating(false);
      },
    });
  };

  const handleOpenMenu = () => {
    if (!isOpen) openMenu();
    else closeMenu();
  };

  return (
    <section className="example-three w-full">
      <div
        className="fixed w-[100vw] h-[100svh] bg-black z-[1] bg-white"
        style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)" }}
        ref={menuOverlayRef}
      >
        <div
          className="relative w-[100vw] h-[100svh] will-change-transform origin-left-bottom flex items-end p-[2.5em]"
          ref={menuContentRef}
        >
          <div className="absolute top-0 left-0 w-full h-full z-[-1]">
            <img
              src="/development.jpg"
              alt="hero"
            />
          </div>
          <h1 className="text-8xl/1 font-bold uppercase text-left w-80">
            Create a unique digital experience to comunicate your ideas
          </h1>
        </div>
      </div>

      <div
        className="relative w-[100vw] h-[100svh] will-change-transform origin-top-right"
        ref={containerRef}
      >
        <div className="relative w-full h-[100svh] p-[2.5em] flex items-end overflow-hidden ">
          <div className="absolute top-0 left-0 w-full h-full z-[-1]">
            <img src="/design.jpg" alt="hero" />
          </div>
          <h1 className="text-8xl/1 font-bold uppercase text-left w-80">
            Design beautiful messages to connect with your the heart
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ExampleThree;