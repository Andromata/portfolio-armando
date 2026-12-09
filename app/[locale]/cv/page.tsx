"use client"

import { profile, skills } from "@/lib/data"
import { useTranslations } from "next-intl"

export default function CVPage() {
  const t = useTranslations('cv')
  return (
    <main id="main" className="min-h-[100dvh] bg-white text-zinc-900">
      <div className="w-full h-[1px] bg-white pt-[7.5svh] border-b print:hidden"/>
      <article className="container mx-auto px-6 py-8 print:px-0">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">{profile.name}</h1>
          <p className="text-zinc-600">{profile.role} · {profile.location}</p>
          <div className="mt-2 text-sm text-zinc-700">
            <p>{profile.phone} · {profile.email} · {profile.linkedin}</p>
            <p className="mt-2 max-w-3xl">{t('summary')}</p>
          </div>
        </header>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">{t('title-experience')}</h2>
          <ul className="mt-3 space-y-4">
            {(Object.entries(t.raw('experience')) as [string, { role: string; company: string; date: string; bullets: Record<string, string> }][]).map(([key, value]) => (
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
          <h2 className="font-semibold text-lg border-b pb-1">{t('title-languages')}</h2>
          <ul className="mt-2 text-sm list-disc ml-5">
            {Object.values(t.raw('languages')).map((bullet, idx) => <li key={idx}>{bullet as string}</li>)}
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold text-lg border-b pb-1">{t('title-education')}</h2>
          <ul className="mt-2 text-sm list-disc ml-5">
            {Object.values(t.raw('education')).map((bullet, idx) => <li key={idx}>{bullet as string}</li>)}
          </ul>
        </section>
      </article>

      <style jsx global>{`
        @media print {
          @page { margin: 12mm; }
          a { text-decoration: none; color: inherit; }
        }
      `}</style>
    </main>
  )
}