"use client"

import { Button } from "@/components/ui/button"
import { Mail, Phone, Copy, Check, Linkedin } from 'lucide-react'
import Link from "next/link"
import { useState } from "react"
import { profile } from "@/lib/data"

export default function Contact() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null)

  async function copy(text: string, type: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 1500)
    } catch {}
  }

  return (
    <div className="relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_center,rgba(190,242,100,0.07),transparent_60%)]" />
      </div>
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold">Contacto</h2>
        <p className="mt-3 text-zinc-400 max-w-2xl">
          ¿Tienes un proyecto o propuesta? Estoy abierto a nuevas oportunidades, liderazgo técnico y consultoría.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            onClick={() => copy(profile.email, "email")}
            className="bg-lime-500 hover:bg-lime-500/90 text-black"
          >
            <Mail className="mr-2 h-4 w-4" />
            {profile.email}
            {copied === "email" ? <Check className="ml-2 h-4 w-4" /> : <Copy className="ml-2 h-4 w-4" />}
          </Button>
          <Button
            onClick={() => copy(profile.phone, "phone")}
            variant="outline"
            className="border-white/10 text-zinc-200 hover:bg-white/5"
          >
            <Phone className="mr-2 h-4 w-4" />
            {profile.phone}
            {copied === "phone" ? <Check className="ml-2 h-4 w-4" /> : <Copy className="ml-2 h-4 w-4" />}
          </Button>
          <Button asChild variant="outline" className="border-white/10 text-zinc-200 hover:bg-white/5">
            <Link href="https://www.linkedin.com/in/aazarate" target="_blank" rel="noreferrer">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
