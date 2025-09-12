"use client"

import { useRef, useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import carouselAnimation from '../public/Card carousel _ Vertical.json'

interface Experience {
  company: string
  role: string
  period: string
  bullets: string[]
  tags?: string[]
  logo?: string
}

interface LottieCarouselProps {
  experiences: Experience[]
}

export default function LottieCarousel({ 
  experiences
}: LottieCarouselProps) {
  const [currentFrame, setFrame] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const lottieRef = useRef<any>(null)

  // Avanzar a la siguiente card
  const next = () => {
    if (isPlaying) return // Prevenir múltiples clicks
    
    let nextFrame
    if (currentFrame === 450) {
      nextFrame = 150 // Ir del 450 al 150 (reiniciar)
    } else {
      nextFrame = currentFrame + 150
    }
    
    setIsPlaying(true)
    
    // Reproducir desde el frame actual hasta el siguiente
    lottieRef.current.playSegments([currentFrame, nextFrame], true)
    
    setTimeout(() => {
      setFrame(nextFrame)
      lottieRef.current.pause()
      setIsPlaying(false)
    }, 1000)
  }

  // Retroceder a la card anterior
  const prev = () => {
    if (isPlaying) return // Prevenir múltiples clicks
    
    let prevFrame
    if (currentFrame === 0) {
      prevFrame = 450 // Ir del 0 al 450 (último)
    } else {
      prevFrame = currentFrame - 150
    }
    
    setIsPlaying(true)
    
    // Reproducir desde el frame actual hasta el anterior
    lottieRef.current.playSegments([currentFrame, prevFrame], true)
    
    setTimeout(() => {
      setFrame(prevFrame)
      lottieRef.current.pause()
      setIsPlaying(false)
    }, 1000)
  }

  return (
    <div className="relative w-full h-[800px] overflow-hidden">
      {/* Animación Lottie de fondo */}
      <Lottie
        lottieRef={lottieRef}
        animationData={carouselAnimation}
        loop={false}
        autoplay={false}
        style={{ 
          width: '100%', 
          height: '100%',
          objectFit: 'cover'
        }}
        className="absolute inset-0 z-0"
      />

      {/* Overlay con blur solo arriba y abajo (eje Y) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Gradiente superior */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/100 via-black/90 to-transparent" />
        
        {/* Gradiente inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/100 via-black/90 to-transparent" />
      </div>

      {/* Overlay con las cards reales
      <div className="relative z-10 flex flex-col gap-6 py-20 px-4 h-full">
        {visibleCards.map((exp, index) => {
          const logoSrc = exp.logo || "/placeholder.svg?height=80&width=80"
          const isActive = exp.isActive
          
          return (
            <motion.div
              key={`${exp.company}-${exp.position}`}
              className={cn(
                "bg-white rounded-2xl p-8 shadow-lg border border-gray-100",
                "transition-all duration-500 ease-out",
                isActive 
                  ? "scale-100 opacity-100 shadow-2xl" 
                  : "scale-95 opacity-60"
              )}
              style={{
                height: "600px",
                filter: isActive ? "blur(0px)" : "blur(2px)"
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ 
                scale: isActive ? 1.02 : 0.98,
                transition: { duration: 0.2 }
              }}
            >
              <div className="flex items-start gap-6 mb-8">
                <div className="relative h-20 w-20 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex-shrink-0">
                  <Image
                    src={logoSrc}
                    alt={`Logo ${exp.company}`}
                    fill
                    sizes="80px"
                    className="object-contain p-3"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {exp.company}
                  </h2>
                  <h3 className="text-lg text-indigo-600 mb-2 font-medium">
                    {exp.role}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {exp.period}
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Logros y Responsabilidades
                </h4>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet: string, bulletIndex: number) => (
                    <motion.li
                      key={bulletIndex}
                      className="flex items-start gap-3 text-gray-700"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: isActive ? 1 : 0.7, 
                        x: 0 
                      }}
                      transition={{ 
                        delay: isActive ? bulletIndex * 0.1 : 0, 
                        duration: 0.3 
                      }}
                    >
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                      <span className="text-sm leading-relaxed">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {exp.tags?.length && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">
                    Tecnologías y Herramientas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag: string, tagIndex: number) => (
                      <motion.span
                        key={tag}
                        className="px-3 py-1.5 rounded-full text-xs font-medium border border-lime-200 bg-lime-50 text-lime-700"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ 
                          opacity: isActive ? 1 : 0.7, 
                          scale: isActive ? 1 : 0.95 
                        }}
                        transition={{ 
                          delay: isActive ? 0.5 + tagIndex * 0.05 : 0, 
                          duration: 0.2 
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div> */}

      {/* Botones de navegación */}
      <button
        onClick={ prev}
        disabled={isPlaying}
        className="absolute left-[25%] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-50"
      >
        <svg className="w-8 h-8 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={ next}
        disabled={isPlaying}
        className="absolute right-[25%] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-50"
      >
        <svg className="w-8 h-8 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Gradientes de blur en extremos */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
    </div>
  )
}
