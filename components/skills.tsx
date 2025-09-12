"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { skills } from "@/lib/data"

export default function Skills() {
  const categories = Object.keys(skills) as (keyof typeof skills)[]

  return (
    <div className="container mx-auto px-4 py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Skills</h2>
      <Tabs defaultValue={categories[0]} className="w-full">
        <TabsList className="bg-white/5 border border-white/10">
          {categories.map((c) => (
            <TabsTrigger key={c} value={c} className="data-[state=active]:bg-lime-500 data-[state=active]:text-black">
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((c) => (
          <TabsContent key={c} value={c} className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {skills[c].map((s) => (
                <li key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-200">
                  {s}
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
