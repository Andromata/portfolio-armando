import { useTranslations } from "next-intl";
import { publishedExperiments, type LabExperiment } from "@/lib/content/lab";
import ExperimentDemo from "./ExperimentDemo";

const container = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

const stageClass: Record<LabExperiment["stage"], string> = {
  wide: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]",
  square: "aspect-square",
};

/** Design Engineering Lab: an index of live studies on the dark surface. */
export default function LabSection() {
  const t = useTranslations("lab");
  const experiments = publishedExperiments();
  if (experiments.length === 0) return null;

  return (
    <section id="lab" aria-labelledby="lab-title" className="bg-secondary text-neutral">
      <header className={`${container} pt-24 md:pt-32 pb-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end`}>
        <div className="md:col-span-8 flex flex-col gap-4">
          <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-highlights">
            {t("eyebrow")}
          </p>
          <h2
            id="lab-title"
            className="font-league font-black uppercase leading-[0.85] tracking-[-0.05em] text-[clamp(2.75rem,9vw,7.5rem)]"
          >
            {t("title")}
          </h2>
        </div>
        <p className="md:col-span-4 font-space text-space-p text-neutral/75 max-w-[38ch] md:justify-self-end">
          {t("intro")}
        </p>
      </header>

      <ol className="pb-24 md:pb-32">
        {experiments.map((experiment, index) => (
          <li key={experiment.slug}>
            <Experiment experiment={experiment} index={index} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experiment({ experiment, index }: { experiment: LabExperiment; index: number }) {
  const t = useTranslations(`lab.experiments.${experiment.messageKey}`);
  const tLabels = useTranslations("lab.labels");
  const notes = t.raw("notes") as string[];
  const techniques = t.raw("techniques") as string[];
  const headingId = `lab-${experiment.slug}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8 py-12 border-t border-neutral/15`}
    >
      <div className="lg:col-span-4 flex flex-col gap-5">
        <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-neutral/60">
          L/{String(index + 1).padStart(2, "0")}
        </p>
        <h3
          id={headingId}
          className="font-league font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(2rem,4vw,3.25rem)]"
        >
          {t("title")}
        </h3>
        <p className="font-space text-space-p text-neutral/85">{t("concept")}</p>

        <div className="flex flex-col gap-1 border-t border-neutral/15 pt-4">
          <h4 className="font-space text-space-p-small uppercase tracking-[0.15em] text-highlights">
            {tLabels("instructions")}
          </h4>
          <p className="font-space text-space-p-small">{t("instructions")}</p>
          <p className="hidden motion-reduce:block font-space text-space-p-small text-neutral/60">
            {tLabels("reducedMotion")}
          </p>
        </div>

        <p className="font-space text-space-p-small text-neutral/70">
          <span className="sr-only">{tLabels("techniques")}: </span>
          {techniques.join(" · ")}
        </p>

        <details className="group border-t border-neutral/15 pt-4">
          <summary className="cursor-pointer font-space text-space-p-small uppercase tracking-[0.15em] text-highlights list-none flex items-center gap-2">
            <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
            {tLabels("notes")}
          </summary>
          <ul className="mt-3 flex flex-col gap-2 font-space text-space-p-small text-neutral/80">
            {notes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </details>

        {experiment.sourceHref && (
          <a
            href={experiment.sourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start font-space text-space-p-small border-b border-neutral/40 hover:border-primary transition-colors"
          >
            {tLabels("source")} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <div
        role="group"
        aria-label={tLabels("demo", { title: t("title") })}
        className={`lg:col-span-8 relative overflow-hidden border border-neutral/15 ${stageClass[experiment.stage]}`}
      >
        <ExperimentDemo slug={experiment.slug} />
      </div>
    </article>
  );
}
