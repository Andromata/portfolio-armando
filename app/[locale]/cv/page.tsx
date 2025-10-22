"use client"

import { profile, experiences, skills } from "@/lib/data"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

export default function CVPage() {
  const t = useTranslations('cv')
  return (
    <div className="min-h-[100dvh] bg-white text-zinc-900">
      <div className="print:hidden sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="hover:bg-zinc-100 p-2 rounded-md transition-colors">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>   
          <button onClick={() => window.print()} className="h-[45px] bg-lime-600 hover:bg-lime-600/90 text-white p-2 rounded-2xl flex items-center gap-2">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Guardar como PDF
          </button>
        </div>
      </div>

      <article className="container mx-auto px-6 py-8 print:px-0">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">{profile.name}</h1>
          <p className="text-zinc-600">{profile.role}</p>
          <div className="mt-2 text-sm text-zinc-700">
            <p>{profile.phone} · {profile.email} · LinkedIn: {profile.linkedin}</p>
            <p className="mt-2 max-w-3xl">{t('summary')}</p>
          </div>
        </header>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">{t('title-experience')}</h2>
          <ul className="mt-3 space-y-4">
            {Object.entries(t.raw('experience')).map(([key, value]: [string, any]) => (
              <li key={key}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="font-medium">{value.role} — {value.company}</div>
                  <div className="text-sm text-zinc-600">{value.date}</div>
                </div>
                <ul className="mt-1 list-disc ml-5 text-sm text-zinc-800">
                  {Object.values(value.bullets).map((bullet, idx) => <li key={idx}>{bullet as string}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">{t('title-skills')}</h2>
          <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {Object.entries(skills).map(([key, list]) => {
              const skillsTranslations = t.raw('skills') as Record<string, string>;
              const translatedTitle = skillsTranslations[key] || key;
              return (
                <div key={key}>
                  <div className="font-medium">{translatedTitle}</div>
                  <div className="text-zinc-700">{list.join(", ")}</div>
                </div>
              );
            })}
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