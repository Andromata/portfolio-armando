import { setRequestLocale } from "next-intl/server";
import { Hero } from "../_modules/1-hero";
import { Intro } from "../_modules/2-intro";
import { WorkSection } from "../_modules/3-work";
import { LabSection } from "../_modules/4-lab";
import { AboutSection } from "../_modules/5-about";
import { Contact } from "../_modules/6-contact";
import HomeShell from "../components/HomeShell";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HomeShell />
      <main id="main" className="min-h-screen w-full overflow-x-hidden bg-background">
        <div className="bg-secondary">
          <Hero />
          <Intro />
        </div>
        <WorkSection />
        <LabSection />
        <AboutSection />
        <Contact />
      </main>
    </>
  );
}
