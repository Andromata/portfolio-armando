import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCaseStudy } from "@/lib/content/work";
import AboutPortrait from "./AboutPortrait";
import AboutIntro from "./AboutIntro";

const container = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

/** Experience entries in display order. `caseStudy` links only when that case study is published. */
const EXPERIENCE = [
  { key: "multitravel", caseStudy: "multitravel" },
  { key: "iagenda", caseStudy: "iagenda" },
  { key: "dux" },
  { key: "ml" },
  { key: "design" },
] as const;

const FACTS = ["design", "development", "team", "companies"] as const;

/** About & Experience: portrait, statement, trajectory and a few facts. */
export default function AboutSection() {
  const t = useTranslations("about");
  const tWork = useTranslations("work.labels");

  return (
    <section id="about" aria-labelledby="about-title" className="bg-background text-secondary">
      {/* Banda oscura: continúa en el bloque del retrato, cuyas esquinas inferiores dejan ver el fondo claro. */}
      <header className="bg-secondary text-neutral">
        <div className={`${container} pt-24 md:pt-32 pb-10 flex flex-col gap-4`}>
        <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-highlights">
          {t("eyebrow")}
        </p>
        <h2
          id="about-title"
          className="font-league font-black uppercase leading-[0.85] tracking-[-0.05em] text-[clamp(2.75rem,9vw,7.5rem)]"
        >
          {t("title")}
        </h2>
        </div>
      </header>

      <AboutPortrait statement={t("statement")} alt={t("portraitAlt")} />

      <div className={`${container} py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-16`}>
        <div className="lg:col-span-7">
          <AboutIntro
            intro={t("intro")}
            description={t.rich("description", { strong: (chunks) => <strong>{chunks}</strong> })}
          />
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70 mb-4">
            {t("factsTitle")}
          </h3>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-secondary/25 pt-6">
            {FACTS.map((fact) => (
              <div key={fact} className="flex flex-col gap-1">
                <dt className="order-2 font-space text-space-p-small text-secondary/75">
                  {t(`facts.${fact}.label`)}
                </dt>
                <dd className="order-1 font-league font-black leading-none tracking-[-0.05em] text-[clamp(3rem,6vw,4.5rem)]">
                  {t(`facts.${fact}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-12">
          <h3 className="font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70 mb-4">
            {t("experienceTitle")}
          </h3>
          <ol className="border-t border-secondary/25">
            {EXPERIENCE.map((item) => {
              const caseStudy = "caseStudy" in item ? getCaseStudy(item.caseStudy) : undefined;
              return (
                <li
                  key={item.key}
                  className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1 py-6 border-b border-secondary/25"
                >
                  <p className="md:col-span-2 font-space text-space-p-small text-secondary/70 md:pt-2">
                    {t(`experience.${item.key}.period`)}
                  </p>
                  <div className="md:col-span-4 flex flex-col">
                    <p className="font-league font-bold text-[clamp(1.75rem,3.5vw,2.5rem)] leading-none">
                      {t(`experience.${item.key}.company`)}
                    </p>
                    <p className="font-space text-space-p-small mt-2">{t(`experience.${item.key}.role`)}</p>
                  </div>
                  <p className="md:col-span-4 font-space text-space-p md:pt-1">
                    {t(`experience.${item.key}.summary`)}
                  </p>
                  <div className="md:col-span-2 md:text-right md:pt-1">
                    {caseStudy && (
                      <Link
                        href={`/work/${caseStudy.slug}`}
                        className="font-space text-space-p-small border-b border-secondary/40 hover:border-primary transition-colors"
                      >
                        {tWork("caseStudy")} <span aria-hidden="true">→</span>
                        <span className="sr-only">: {t(`experience.${item.key}.company`)}</span>
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
