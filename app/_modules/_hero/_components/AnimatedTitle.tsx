import { useMemo } from "react"

export default function AnimatedTitle({ text }: { text: string }) {
  const words = useMemo(() => text.split(" "), [text])

  return (
    <h1
      className="font-bold tracking-tight leading-tight break-words"
      style={{ fontSize: "clamp(1.5rem, 2vw + 1.5rem, 10rem)" }}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block mr-3">
          {word.split("").map((c, ci) => (
            <span
              key={ci + c}
              className="inline-block will-change-transform"
              style={{ transformOrigin: "50% 70%" }}
            >
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}