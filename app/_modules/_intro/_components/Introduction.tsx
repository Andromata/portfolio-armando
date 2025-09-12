"use client"

import { motion, useTransform } from "framer-motion"
import { useLenisParallax } from "@/hooks/useLenisParallax"
import Lottie from "lottie-react"
import loveAnimation from "../../../../public/love.json"
import plantAnimation from "../../../../public/pants.json"
import mateAnimation from "../../../../public/mate.json"
import musicAnimation from "../../../../public/music.json"
import pencilAnimation from "../../../../public/pencil.json"
import { cn } from "@/lib/utils"

export default function Introduction() {
  const offsetY = useLenisParallax({ speed: 0.1 })
  const y = useTransform(offsetY, [0, 300], [0, -1200])
  const opacity = useTransform(offsetY, [0, 30, 85, 92], [0, 1, 1, 0])
  return (
    <div className="flex justify-center items-center p-[100px]" >
      <div className={cn(
        "rounded-3xl p-8 md:p-12 w-[70%]",
        "bg-gradient-to-br from-zinc-900/95 via-zinc-800/90 to-zinc-900/95 backdrop-blur-sm",
        "border border-white/10 shadow-2xl",
      )}
      >
        {/* Efecto de brillo sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />

        <div className="flex flex-row justify-around w-full gap-8">
          <div className="w-full h-full flex flex-col md:justify-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-4xl"
            >
              <h1 className="gap-2 text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Hola, soy{" "}
                <span className="bg-gradient-to-r from-indigo-400 from-0% to-lime-400 to-95% bg-clip-text text-transparent">
                  Angel
                </span>
              </h1>


              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-xl md:text-2xl text-zinc-300 mb-8 leading-relaxed"
              >
                Senior Frontend Developer & Tech Lead con 5+ años de experiencia especializado en React y Next.js.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-xl text-zinc-400 max-w-3xl"
              >
                Enfocado en construir interfaces escalables, de alto rendimiento y accesibles.
                Experiencia en arquitectura frontend, SSR y estado; también manejo backend con Node.js, Express y PostgreSQL.
              </motion.p>
            </motion.div>
          </div>
          <div className="flex flex-col justify-around w-[10%]">
            <Lottie
              animationData={loveAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '80%' }}
            />
            <Lottie
              animationData={plantAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '80%' }}
            />
            <Lottie
              animationData={mateAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '80%' }}
            />
            <Lottie
              animationData={musicAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '80%' }}
            />
            <Lottie
              animationData={pencilAnimation}
              loop={true}
              autoplay={true}
              style={{ width: '100%', height: '80%' }}
            />
          </div>
        </div>

        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl" />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-lime-500/20 to-indigo-500/20 rounded-full blur-xl" />
      </div>
    </div>
  )
}
