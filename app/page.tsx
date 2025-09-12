"use client"
import SiteHeader from "@/components/site-header"

import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"
import { HeroContainer } from "./_modules/_hero"
import { Introduction } from "./_modules/_intro"
import { Experience } from "./_modules/_experience"

export default function Page() {
  return (
    <main className="relative bg-black text-zinc-200">
      <SiteHeader />
      <section id="inicio" className="relative">
        <HeroContainer />
      </section>
      <section id="introduccion" className="relative">
        <Introduction />
      </section>
      <section id="experiencia" className="relative">
        <Experience />
      </section>
      <section id="proyectos" className="relative">
        <Projects />
      </section>
      <section id="skills" className="relative">
        <Skills />
      </section>
      <section id="contacto" className="relative">
        <Contact />
      </section>
      <footer className="relative border-t border-white/5">
        <div className="container mx-auto px-4 py-8 text-sm text-zinc-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>{new Date().getFullYear()} © Armando Ángel Zárate — Hecho con Next.js</p>
            <p className="text-xs">Interactividad sutil: spotlight, tilt cards, transiciones y texturas grunge.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
