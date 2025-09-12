"use client"

import { useEffect } from "react"
import { useMotionValue } from "framer-motion"
import { useLenis } from "../app/contexts/LenisContext"

interface UseLenisParallaxOptions {
  speed?: number
  offset?: number
}

export function useLenisParallax(options: UseLenisParallaxOptions = {}) {
  const { speed = 0.5, offset = 0 } = options
  const { scroll } = useLenis()
  const motionOffsetY = useMotionValue(0)

  useEffect(() => {
    const newOffset = scroll * speed + offset
    motionOffsetY.set(newOffset)
  }, [scroll, speed, offset, motionOffsetY])

  return motionOffsetY
}