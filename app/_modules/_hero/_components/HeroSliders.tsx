"use client"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import AnimatedTitle from "./AnimatedTitle"
import { cn } from "@/lib/utils"

interface Slide {
  title: string
  kicker?: string
}

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const timerRef = useRef<number | null>(null)

  const goTo = (next: number, dir: 1 | -1) => {
    setDirection(dir)
    setIndex((next + slides.length) % slides.length)
  }

  useEffect(() => {
    // autoplay
    timerRef.current && window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      goTo(index + 1, 1)
    }, 6000)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [index])

  const current = slides[index]

  return (
    <div className="relative pt-[1rem] pb-[3rem]">
      <div className="flex items-start justify-between gap-4">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              className="w-[70%]"
              initial="enter"
              animate="center"
              exit="exit"
              variants={{
                enter: (dir: 1 | -1) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
                center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
                exit: (dir: 1 | -1) => ({
                  opacity: 0,
                  x: dir > 0 ? -40 : 40,
                  transition: { duration: 0.35, ease: "easeIn" },
                }),
              }}
            >
              <AnimatedTitle text={current.title} />
              {current.kicker ? (
                <motion.p
                  className="w-[80%] mt-3 text-zinc-200"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  {current.kicker}
                </motion.p>
              ) : null}
            </motion.div>
          </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="mt-5 flex items-center gap-2 mb-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            onClick={() => goTo(i, i > index ? 1 : -1)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-6 bg-lime-500" : "w-3 bg-white/20 hover:bg-white/40",
            )}
          />
        ))}
      </div>
    </div>
  )
}