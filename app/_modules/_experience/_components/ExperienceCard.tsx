"use client"
import { Experience } from "@/lib/data";
import { useGSAP } from "@gsap/react";
import Image from "next/image"
import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  experience: Experience;
  isOpen: boolean;
  onToggle: () => void;
};

const ExperienceCard = ({ experience, isOpen, onToggle }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const expandedRef = useRef<HTMLDivElement>(null);

  // Animación inicial scroll
  useGSAP(() => {
    if (!cardRef.current || !blockRef.current || !textRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 100%",
        end: "+=250",
        scrub: 0.3,
      },
    });

    tl.from(cardRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.4,
      ease: "power3.out",
    });
    tl.from(blockRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.6,
      ease: "power3.out",
    });
    tl.from(textRef.current?.children || [], {
      x: 80,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "power3.out",
    }, "-=0.1");
  }, []);

  // Hover efecto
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

  // Animar apertura/cierre
  useEffect(() => {
    if (!expandedRef.current) return;
    if (isOpen) {
      gsap.to(expandedRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.5,
        ease: "power2.out"
      });
    } else {
      gsap.to(expandedRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in"
      });
    }
  }, [isOpen]);

  return (
    <>
    <div
      ref={cardRef}
      onClick={onToggle}
      className="relative flex flex-col w-full rounded-2xl overflow-hidden shadow-lg bg-zinc-900 cursor-pointer"
    >
      {/* Bloque inclinado */}
      <div
        ref={blockRef}
        className="absolute top-0 left-0 h-full w-1/4 flex items-center justify-center"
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
        <h3 className="text-4xl font-bold text-indigo-400">{experience.company}</h3>
        <p className="text-2xl text-indigo-400">{experience.role}</p>
        <p className="text-zinc-400 text-xl">{experience.period}</p>
      </div>
    </div>

     {/* Expansión */}
     <div
        ref={expandedRef}
        className="overflow-hidden px-6 pb-6"
        style={{ height: 0, opacity: 0 }}
      >
        <p className="text-zinc-200 text-lg mb-4  relative z-10 flex-1 p-6 flex flex-col justify-center translate-x-1/4">{experience.description}</p>
        {/* {experience.images?.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {experience.images.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`Imagen ${i + 1} de ${experience.company}`}
                width={400}
                height={300}
                className="rounded-lg object-cover"
              />
            ))}
          </div>
        )} */}
      </div>
    </>
  );
};

export default ExperienceCard;
