import { useTranslations } from "next-intl";
import { featuredWork, previousWork } from "@/lib/content/work";
import FeaturedWork from "./FeaturedWork";
import FeaturedPreview from "./FeaturedPreview";
import { projectCompositions } from "../projects";

/** Selected Work: featured case studies as editorial bands, earlier work as a compact index. */
export default function WorkSection() {
  const t = useTranslations("work");
  const featured = featuredWork();
  const previous = previousWork();

  return (
    <section id="work" aria-labelledby="work-title" data-nav-surface="light" className="bg-background text-secondary">
      <header className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 pt-24 md:pt-32 pb-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        {/* Red rule: picks up the CRAFT mark that resolves just above this header. */}
        <span aria-hidden="true" className="md:col-span-12 block h-1 w-16 bg-primary" />
        <h2
          id="work-title"
          className="md:col-span-8 font-league font-black uppercase leading-[0.85] tracking-[-0.05em] text-[clamp(3rem,10vw,8rem)]"
        >
          {t("title")}
        </h2>
        <p className="md:col-span-4 font-space text-space-p max-w-[36ch] md:justify-self-end">
          {t("intro")}
        </p>
      </header>

      {featured.map((entry, index) =>
        projectCompositions[entry.slug]?.PreviewGraphic ? (
          <FeaturedPreview key={entry.slug} entry={entry} index={index} />
        ) : (
          <FeaturedWork key={entry.slug} entry={entry} index={index} />
        )
      )}

      {previous.length > 0 && <PreviousWork slugs={previous.map((p) => p.slug)} />}
    </section>
  );
}

function PreviousWork({ slugs }: { slugs: string[] }) {
  const t = useTranslations("work");

  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 py-16 md:py-24">
      <h3 className="font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70 mb-6">
        {t("labels.previous")}
      </h3>
      <ul className="border-t border-secondary/25">
        {slugs.map((slug) => (
          <li
            key={slug}
            className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1 py-6 border-b border-secondary/25"
          >
            <p className="md:col-span-4 font-league font-bold text-[clamp(1.75rem,4vw,2.5rem)] leading-none">
              {t(`projects.${slug}.title`)}
            </p>
            <p className="md:col-span-3 font-space text-space-p-small text-secondary/70 md:pt-2">
              {t(`projects.${slug}.role`)} · {t(`projects.${slug}.period`)}
            </p>
            <p className="md:col-span-5 font-space text-space-p">{t(`projects.${slug}.summary`)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
