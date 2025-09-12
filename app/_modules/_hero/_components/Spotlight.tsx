import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"

export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    function onMove(e: PointerEvent) {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    setReady(true)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        "bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),rgba(132,204,22,0.15),transparent_60%)]",
      )}
      style={
        ready ? ({ ["--x" as any]: `${pos.x}px`, ["--y" as any]: `${pos.y}px` } as React.CSSProperties) : undefined
      }
    />
  )
}