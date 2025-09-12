"use client"

import { useRef, useState } from "react"
import { motion, useTransform } from "framer-motion"
import { experiences } from "@/lib/data"
import { useLenisParallax } from "@/hooks/useLenisParallax"
import ExpCard from "./ExpCard"
import { cn } from "@/lib/utils"

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState(0);
  const sectionRef = useRef(null);

  const offsetY = useLenisParallax({ speed: 1 });
  const opacity = useTransform(offsetY, [0, 600], [0, 1]);

  return (
    <motion.div
      ref={sectionRef}
      className="w-full relative px-4 md:px-8 flex flex-col gap-9 "
      style={{
        opacity,
      }}
    >

      {/* Header */}
      <h2 className="text-3xl md:text-4xl font-bold">Experiencia</h2>

      {/* Cards*/}
      <div className="w-full gap-4 flex flex-wrap justify-start ">
        {experiences.map((exp, index) => {
          const logoSrc = exp.logo || "/placeholder.svg?height=64&width=64"
          const isSelected = selectedExperience === index
          return (
            <ExpCard
              key={index}
              exp={exp}
              index={index}
              selectedExperience={selectedExperience}
              setSelectedExperience={setSelectedExperience}
              isSelected={isSelected}
              logoSrc={logoSrc}
            />
          )

        })}
      </div>

      {/* Selected Experience*/}
      <div className={cn(
        "w-full justify-center items-center",
      )}>
        <div className={cn(
        "w-full justify-center items-center",
        "bg-gradient-to-br from-zinc-900/95 via-zinc-800/90 to-zinc-900/95 backdrop-blur-sm",
        "rounded-3xl border border-white/10",
        "p-4",
      )}>
        <h3 className="text-2xl font-bold">{experiences[selectedExperience].company}</h3>
        <p className="text-zinc-600">{experiences[selectedExperience].role}</p>
        <p className="text-zinc-600">{experiences[selectedExperience].period}</p>
        </div>
      </div>
    </motion.div>
  )
}
