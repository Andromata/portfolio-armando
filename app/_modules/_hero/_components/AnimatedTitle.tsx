import { motion } from "framer-motion"
import { useMemo } from "react"

export default function AnimatedTitle({ text }: { text: string }) {
  const words = useMemo(() => text.split(" "), [text])

  const container = {
    initial: {},
    play: {
      transition: {
        staggerChildren: 0.03,
        staggerDirection: -1,
      },
    },
    hover: {},
  }

  const letter = {
    initial: { opacity: 0, x: 24, filter: "blur(4px)" },
    play: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.4  } },
    hover: {
      scale: 1.12,
      y: -1,
      textShadow: "0 6px 18px rgba(190,242,100,0.25)",
      transition: { stiffness: 350, damping: 16 },
    },
  }

  return (
    <motion.h1
      className="font-bold tracking-tight leading-tight break-words"
      style={{ fontSize: "clamp(1.5rem, 2vw + 1.5rem, 10rem)" }}
      variants={container}
      initial="initial"
      animate="play"
      whileHover="hover"
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block mr-3">
          {word.split("").map((c, ci) => (
            <motion.span
              key={ci + c}
              variants={letter}
              className="inline-block will-change-transform"
              style={{ transformOrigin: "50% 70%" }}
            >
              {c}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  )
}