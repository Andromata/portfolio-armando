"use client"

import { profile, experiences, skills } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { FileDown } from 'lucide-react'

export default function CVPage() {
  return (
    <div className="min-h-[100dvh] bg-white text-zinc-900">
      <div className="print:hidden sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="font-semibold">CV — {profile.name}</h1>
          <Button onClick={() => window.print()} className="bg-lime-600 hover:bg-lime-600/90 text-white">
            <FileDown className="mr-2 h-4 w-4" />
            Guardar como PDF
          </Button>
        </div>
      </div>

      <article className="container mx-auto px-6 py-8 print:px-0">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">{profile.name}</h1>
          <p className="text-zinc-600">{profile.role}</p>
          <div className="mt-2 text-sm text-zinc-700">
            <p>{profile.phone} · {profile.email} · LinkedIn: {profile.linkedin}</p>
            <p className="mt-2 max-w-3xl">{profile.summary}</p>
          </div>
        </header>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">Experiencia</h2>
          <ul className="mt-3 space-y-4">
            {experiences.map((exp, i) => (
              <li key={i}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="font-medium">{exp.role} — {exp.company}</div>
                  <div className="text-sm text-zinc-600">{exp.period}</div>
                </div>
                <ul className="mt-1 list-disc ml-5 text-sm text-zinc-800">
                  {exp.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">Skills</h2>
          <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {Object.entries(skills).map(([cat, list]) => (
              <div key={cat}>
                <div className="font-medium">{cat}</div>
                <div className="text-zinc-700">{list.join(", ")}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">Idiomas</h2>
          <p className="mt-2 text-sm">Español nativo · Inglés avanzado (C1) · Francés y Portugués básicos</p>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">Formación</h2>
          <ul className="mt-2 text-sm list-disc ml-5">
            <li>Tercer año de Ingeniería Química — Universidad Tecnológica Nacional</li>
            <li>Formación Full Stack intensiva (700+ horas) — proyecto web en equipo</li>
            <li>ML Academy — Frontend Cybersecurity</li>
            <li>Udemy — Fundamentos avanzados de ReactJS, Jest, Next.js</li>
            <li>Documentación oficial — React 18 y Next.js 14</li>
          </ul>
        </section>
      </article>

      <style jsx global>{`
        @media print {
          @page { margin: 12mm; }
          a { text-decoration: none; color: inherit; }
        }
      `}</style>
    </div>
  )
}
