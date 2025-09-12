"use client"

import Image from "next/image"
import Link from "next/link"
import { projects } from "@/lib/data"
import { ExternalLink } from 'lucide-react'
import { useRef } from "react"
import { cn } from "@/lib/utils"

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">Proyectos</h2>
        <p className="text-zinc-400 text-sm">Interactividad: tarjetas con efecto tilt y overlays grunge.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <TiltCard key={p.title} href={p.href}>
            <div className="relative h-52">
              <Image
                src={p.image || "/placeholder.svg"}
                alt={p.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <Image
                src="/images/grunge-1.png"
                alt=""
                fill
                sizes="33vw"
                className="mix-blend-overlay opacity-60"
              />
            </div>
            <div className="p-4 border-t border-white/10 bg-black/40">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{p.title}</h3>
                <ExternalLink className="h-4 w-4 text-zinc-400" />
              </div>
              <p className="mt-1 text-sm text-zinc-400">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}

function TiltCard({
  children,
  href,
  className,
}: {
  children: React.ReactNode
  href?: string
  className?: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  function onMouseMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotX = (py - 0.5) * -8
    const rotY = (px - 0.5) * 8
    el.style.setProperty("--rx", `${rotX}deg`)
    el.style.setProperty("--ry", `${rotY}deg`)
    el.style.setProperty("--px", `${px * 100}%`)
    el.style.setProperty("--py", `${py * 100}%`)
  }

  function onLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", `0deg`)
    el.style.setProperty("--ry", `0deg`)
  }

  const Comp = href ? Link : "div"

  return (
    <Comp
      ref={ref as any}
      href={href as string}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      className={cn(
        "group relative rounded-lg border border-white/10 overflow-hidden bg-white/5",
        "transition-transform duration-200 will-change-transform",
        "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]",
        "hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]",
        className,
      )}
      style={{
        transform: "perspective(700px) rotateX(var(--rx)) rotateY(var(--ry))",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            "radial-gradient(400px circle at var(--px) var(--py), rgba(190, 242, 100, 0.12), transparent 40%)",
        }}
      />
      {children}
    </Comp>
  )
}
