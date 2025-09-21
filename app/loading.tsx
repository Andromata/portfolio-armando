"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Loading = () => {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;

    // Animación de entrada
    gsap.fromTo(
      loader,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.5 }
    );

    // Animación de salida cuando se desmonte
    return () => {
      if (loader) {
        gsap.to(loader, { autoAlpha: 0, duration: 0.5 });
      }
    };
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
    >
      {/* Loader */}
      <div className="w-16 h-16 border-4 border-t-white border-b-white border-l-transparent border-r-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;