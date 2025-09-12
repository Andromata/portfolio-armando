import { motion } from "framer-motion";
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function ExpCard({
  exp,
  index,
  selectedExperience,
  setSelectedExperience,
  isSelected,
  logoSrc
}: 
{ exp: any, index: number, selectedExperience: number, setSelectedExperience: (newIndex: number) => void, isSelected: boolean, logoSrc: string }) {

  const handleExperienceChange = (newIndex: number) => {
    if (newIndex === selectedExperience) return
    setSelectedExperience(newIndex)
  }
   
  return (
    <motion.div
      key={exp.company}
      className={cn(
        "relative p-4 border cursor-pointer transition-all duration-300",
        "bg-gradient-to-br from-zinc-900/95 via-zinc-800/90 to-zinc-900/95 backdrop-blur-sm",
        "rounded-3xl border border-white/10",
        "w-[440px]  flex flex-col justify-center",
        isSelected
          ? "border-indigo-500/70 bg-indigo-500/10 shadow-lg shadow-indigo-500/20"
          : "hover:shadow-md hover:shadow-indigo-500/10"
      )}
      onClick={() => handleExperienceChange(index)}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <div className="flex items-center gap-4 h-full">
        <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-white/20 bg-black/40">
          <Image
            src={logoSrc}
            alt={`Logo ${exp.company}`}
            fill
            sizes="48px"
            className="object-contain p-2"
          />
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-lg font-semibold text-zinc-100 truncate leading-tight">
            {exp.company}
          </h3>
          <p className="text-sm text-zinc-400 truncate leading-tight">
            {exp.role}
          </p>
          <p className="text-xs text-zinc-500 mt-1 leading-tight">
            {exp.period}
          </p>
        </div>
      </div>

      {/* Indicador de selección */}
      <motion.div
        className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isSelected ? 1 : 0,
          opacity: isSelected ? 1 : 0
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}