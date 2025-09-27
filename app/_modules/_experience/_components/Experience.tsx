"use client"

import { useRef, useState } from "react"
import { experiences } from "@/lib/data"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ExperienceCard from "./ExperienceCard"

export default function Experience() {
  const experienceContainerRef = useRef<HTMLDivElement>(null);
  const experienceTitleRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<number | null>(null);

  useGSAP(() => {
    if (!experienceTitleRef.current || !experienceContainerRef.current) return;

    gsap.fromTo(
      experienceTitleRef.current,
      { opacity: 0 },
      {
        opacity: 1,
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
      <h2 ref={experienceTitleRef} className="text-6xl font-thin text-center">Experiencia</h2>

      {/* Experience */}
      <div className="w-full flex flex-col gap-9">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            isOpen={selectedId === experience.id}
            onToggle={() =>
              setSelectedId(selectedId === experience.id ? null : experience.id)
            }
          />
        ))}
      </div>
    </div>
  )
}
