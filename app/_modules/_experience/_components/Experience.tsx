"use client"

import { useRef, useState } from "react"
import { experiences } from "@/lib/data"
import ExpCard from "./ExpCard"
import { cn } from "@/lib/utils"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ExperienceCard from "./ExperienceCard"

export default function Experience() {
  const experienceContainerRef = useRef<HTMLDivElement>(null);
  const experienceTitleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!experienceTitleRef.current || !experienceContainerRef.current) return;

    gsap.fromTo(
      experienceTitleRef.current,
      { opacity: 0 }, // estado inicial
      {
        opacity: 1, // estado final
        color: "#F8F8FA",
        scrollTrigger: {
          trigger: experienceContainerRef.current,
          start: "top 80%",
          end: "top 70%",
          scrub: 0.5,
        },
      }
    );
  }, []);

  return (
    <div
      ref={experienceContainerRef}
      className="w-full relative px-4 md:px-8 flex flex-col bg-none items-center gap-[10vh] mb-[300px]"
    >

      {/* Header */}
      <h2 ref={experienceTitleRef} className="text-6xl md:text-6xl font-thin text-center">Experiencia</h2>

      {/* Experience*/}
      <div className="w-full flex flex-col gap-9">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>

    </div>
  )
};