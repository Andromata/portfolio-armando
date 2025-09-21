"use client"
import { Experience } from "@/lib/data";
import { useGSAP } from "@gsap/react";
import Image from "next/image"
import { useRef } from "react";
import gsap from "gsap";

const ExperienceCard = ({ experience }: { experience: Experience }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const tl = useRef<GSAPTimeline | null>(null);

  useGSAP(() => {
    if (!cardRef.current || !blockRef.current || !textRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardRef.current, // cada card
        start: "top 90%", // cuando el top de la card llegue al 80% del viewport
        end: "+=300", // define un rango fijo de scroll para completar la animación
        scrub: 0.3,   // suaviza la sincronización
      },
    });

    // Card blanca aparece
    tl.from(cardRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.4,
      ease: "power3.out",
    });

    // Bloque inclinado crece desde la derecha
    tl.from(blockRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.6,
      ease: "power3.out",
    });

    // Texto entra desde la derecha
    tl.from(
      textRef.current.children,
      {
        x: 80,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "power3.out",
      },
      "-=0.1"
    );

  }, []);

  useGSAP(() => {
    if (!cardRef.current) return;

    const card = cardRef.current;

    const hoverIn = () => {
      gsap.to(card, { y: -10, scale: 1.009, duration: 0.3, ease: "power2.out" });
    };

    const hoverOut = () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
    };

    card.addEventListener("mouseenter", hoverIn);
    card.addEventListener("mouseleave", hoverOut);

    return () => {
      card.removeEventListener("mouseenter", hoverIn);
      card.removeEventListener("mouseleave", hoverOut);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative flex w-full rounded-2xl overflow-hidden shadow-lg bg-zinc-900 cursor-pointer"
    >
      {/* Bloque inclinado */}
      <div
        ref={blockRef}
        className="absolute top-0 left-0 h-full w-1/4 flex items-center justify-center bg-black"
        style={{
          clipPath: "polygon(0 0, 90% 0, 85% 100%, 0% 100%)",
        }}
      >
        <Image
          src={experience?.logo || ""}
          alt={`Logo ${experience.company}`}
          width={100}
          height={100}
          className="object-contain rounded-lg"
        />
      </div>

      {/* Texto */}
      <div
        ref={textRef}
        className="relative z-10 flex-1 p-6 flex flex-col justify-center translate-x-1/4"
      >
        <h3 className="text-6xl font-bold text-indigo-400">{experience.company}</h3>
        <p className="text-3xl text-indigo-400">{experience.role}</p>
        <p className="text-zinc-400 text-2xl">{experience.period}</p>
        {/* <ul className="text-zinc-200 list-disc list-inside text-2xl">
          {experience.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul> */}
      </div>
    </div>
  )
};

export default ExperienceCard;