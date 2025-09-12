import Image from "next/image"

export default function GrungeBg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Base noise */}
      <Image
        src="/images/grunge-1.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40 mix-blend-soft-light"
        priority
      />
      {/* Edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_center,transparent,black)] opacity-60" />
      {/* Scratches overlay */}
      <Image
        src="/images/grunge-3.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25 mix-blend-overlay"
      />
    </div>
  )
}
