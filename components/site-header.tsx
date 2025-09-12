"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileDown, Github, Linkedin, Mail, } from 'lucide-react'
import { useLenis } from "@/app/contexts/LenisContext";
import Lottie from "lottie-react";
import monsterAnimation from "../public/monster.json"
export default function SiteHeader() {
  const { scrollTo } = useLenis();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 backdrop-blur bg-[#08070B]">
      <div className="container mx-auto px-4 h-14 flex items-center">
      <Lottie
          animationData={monsterAnimation}
          loop={true}
          autoplay={true}
          style={{ height: '70%' }}
        />
        <Button variant="link" onClick={() => scrollTo("inicio")} className="font-semibold tracking-tight cursor-pointer">
          <span className="text-zinc-100">Angel</span>{" "}
          <span className="text-lime-400">Zárate</span>
        </Button>

        <nav aria-label="Secciones" className="ml-auto hidden md:flex items-center gap-6 text-sm">
          <Button variant="link" className="hover:text-zinc-100 text-zinc-300" onClick={() => scrollTo("experiencia")}>Experiencia</Button>
          <Button variant="link"className="hover:text-zinc-100 text-zinc-300" onClick={() => scrollTo("proyectos")}>Proyectos</Button>
          <Button variant="link"className="hover:text-zinc-100 text-zinc-300" onClick={() => scrollTo("skills")}>Skills</Button>
          <Button variant="link"className="hover:text-zinc-100 text-zinc-300" onClick={() => scrollTo("contacto")}>Contacto</Button>
          <Button asChild size="sm" className="bg-lime-500 hover:bg-lime-500/90 text-black">
            <Link href="/cv">
              <FileDown className="mr-2 h-4 w-4" />
              Ver CV
            </Link>
          </Button>
        </nav>

        <div className="ml-2 md:ml-4 flex items-center gap-2 md:gap-3">
          <Button variant="ghost" size="icon" asChild aria-label="LinkedIn">
            <Link href="https://www.linkedin.com/in/aazarate" target="_blank" rel="noreferrer">
              <Linkedin className="h-4 w-4 text-zinc-300" />
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild className="border-white/10 text-zinc-200 hover:bg-white/5">
            <Link href="#contacto">
              <Mail className="mr-2 h-4 w-4" />
              Contacto
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
