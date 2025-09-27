"use client"
import SiteHeader from "@/components/site-header"


import Contact from "@/components/contact"
import { HeroContainer } from "./_modules/_hero"
import { Introduction } from "./_modules/_intro"
import { Experience } from "./_modules/_experience"
import { Projects } from "./_modules/_projects"
import { useRef } from "react"
import Skills from "./_modules/_skills/_components/Skills"

export default function Page() {

  return (
   <main className="relative w-full bg-black text-zinc-200">
      {/* <section id="home" className="relative p-7">
        <HeroContainer />
      </section>
      <section id="intro" className="relative">
        <Introduction />
      </section>
      <section id="skills" className="relative">
        <Skills />
      </section>
      <section id="experience" className="relative">
        <Experience />
      </section>
      <section id="projects" className="relative">
        <Projects />
      </section> */}
      {/* <section id="skills" className="relative">
        <Skills />
      </section> */}
      {/* <section id="contact" className="relative">
        <Contact />
      </section>
      <footer className="relative border-t border-white/5">
        <div className="container mx-auto px-4 py-8 text-sm text-zinc-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>{currentYear} © Armando Ángel Zárate — Hecho con Next.js</p>
            <p className="text-xs">Interactividad sutil: spotlight, tilt cards, transiciones y texturas grunge.</p>
          </div>
        </div>
      </footer> */}
    </main>
    )
}
