"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


export default function HorizontalActiveCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardsRef.current || !containerRef.current) return;

    const cards = Array.from(cardsRef.current.children) as HTMLDivElement[];

    const updateScrollWidth = () =>
      cardsRef.current ? cardsRef.current.scrollWidth - window.innerWidth : 0;

    // Scroll horizontal pinneado con snap
    let horizontalTween = gsap.to(cardsRef.current, {
      x: () => -updateScrollWidth(),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 0%",
        end: () => `+=${updateScrollWidth()}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        snap: 1 / (cards.length - 1),
        invalidateOnRefresh: true, // recalcula scrollWidth dinámico
      },
    });

    // Animación de la primera card visible
    const resizeCard = () => {
      const firstVisible = cards.find((card) => {
        const rect = card.getBoundingClientRect();
        return rect.left + rect.width / 2 >= 0; // primera card que entra
      });

      cards.forEach((card) => {
        if (card === firstVisible) {
          gsap.to(card, { width: 300, height: 200, duration: 0.3 });
        } else {
          gsap.to(card, { width: 200, height: 200, duration: 0.3 });
        }
      });
    };

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: () => `+=${updateScrollWidth()}`,
      scrub: true,
      pin: true,
      onUpdate: resizeCard, // se llama en cada update del scroll horizontal
      invalidateOnRefresh: true,
    });

    // Inicializa la primera card
    resizeCard();
  }, []);

  return (
    <div className="min-h-[200vh]">
      {/* Espacio previo */}
      <div className="h-screen flex items-center justify-center bg-gray-200">
        <h1 className="text-3xl font-bold">Scroll hasta la sección horizontal</h1>
      </div>

      {/* Sección pinneada horizontal */}
      <section
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden bg-gray-100"
      >
        <div
          ref={cardsRef}
          className="flex h-full items-center"
          style={{ width: "max-content" }}
        >
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="w-52 h-52 flex items-center justify-center text-white text-2xl font-bold rounded-lg mx-4"
              style={{ backgroundColor: `hsl(${i * 40}, 70%, 50%)` }}
            >
              Card {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Espacio posterior */}
      <div className="h-screen flex items-center justify-center bg-gray-300">
        <h1 className="text-3xl font-bold">Scroll normal continúa</h1>
      </div>
    </div>
  );
}
