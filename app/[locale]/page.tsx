"use client";

import { Hero } from "../_modules/hero";
import { About } from "../_modules/about";
import { WhatIDo } from "../_modules/whatIDo";
import { Gallery } from "../_modules/gallery";
import { Skills } from "../_modules/skills";

export default function Home() {
  return (
    <main
      id="main"
      className="min-h-screen w-full overflow-hidden bg-[#010000]"
    >
      <Hero />
      <WhatIDo />
      <About />
      <Gallery />
      <Skills />
    </main>
  );
}
