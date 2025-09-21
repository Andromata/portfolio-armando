"use client"
import { useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

interface Slide {
  title: string
  kicker?: string
}

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const kickerRef = useRef<HTMLParagraphElement>(null)

  useGSAP(() => {
    if (!titleRef.current) return;

    const titleElement = titleRef.current

    const tl = gsap.timeline({
      repeat: -1, // loop infinito
      defaults: { ease: "power2.inOut" },
      onRepeat: () => {
        // avanzar el índice cuando arranca una nueva vuelta
        setIndex((prev) => (prev + 1) % slides.length)
      },
    })

    tl.set(titleElement, { rotationX: -90, opacity: 0, transformOrigin: "center center" })

    tl.to(titleElement, {
      rotationX: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
    })
      .to(titleElement, {
        duration: 3, // tiempo visible
      })
      .to(titleElement, {
        rotationX: 90,
        opacity: 0,
        duration: 0.6,
        ease: "power2.in",
      })

    return () => {
      tl.kill()
    }
  }, [])

  useGSAP(() => {
    if (!kickerRef.current) return;

    const kickerElement = kickerRef.current;

    gsap.fromTo(kickerElement, {
      opacity: 0,
    }, {
      opacity: 1,
      duration: 3,
      ease: "power2.out",
    })
  }, [index])

  const current = slides[index]

  return (
    <div className="relative pt-[1rem] pb-[3rem]">
      <div className="flex items-start justify-between gap-4">
        <div className="w-[70%] perspective-[1000px]">
          <h1 ref={titleRef} className="text-9xl font-thin text-white">
            {current.title.toUpperCase()}
          </h1>
          {current.kicker ? (
            <p ref={kickerRef} className="w-[80%] mt-3 text-5xl font-thin text-zinc-200">
              {current.kicker}
            </p>
          ) : null}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-5 flex items-center gap-2 mb-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index
                ? "w-6 bg-lime-500"
                : "w-3 bg-white/20 hover:bg-white/40",
            )}
          />
        ))}
      </div>
    </div>
  )
}
