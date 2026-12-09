import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { WorkEntry } from "@/lib/content/work";
import { projectCompositions } from "../projects";

/**
 * Selected Work preview for projects with their own graphic identity:
 * number, name, role and period, one headline, a few disciplines and the CTA.
 * The three chapters live inside the case study, not here.
 *
 * Mobile reads graphic → name → role → headline → CTA. Desktop puts the
 * graphic on the left and the information on the right, within about a viewport.
 */
export default function FeaturedPreview({ entry, index }: { entry: WorkEntry; index: number }) {
  const t = useTranslations(`work.projects.${entry.slug}`);
  const tLabels = useTranslations("work.labels");
  const Graphic = projectCompositions[entry.slug]?.PreviewGraphic;
  const number = String(index + 1).padStart(2, "0");
  const disciplines = t.raw("disciplines") as string[];
  const headingId = `work-${entry.slug}-title`;

  return (
    <article
      aria-labelledby={headingId}
      data-nav-surface="light"
      className="bg-background text-secondary px-5 md:px-10 lg:px-16 py-10 md:py-14 lg:py-16 border-t border-secondary/20"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 md:items-center">
        <div className="md:col-span-5 flex flex-col gap-3">
          <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70">
            {tLabels("project")} / {number}
          </p>
          {Graphic && <Graphic label={t("previewGraphic")} className="max-w-[420px] md:max-w-none" />}
          <p className="hidden md:block font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/60">
            {t("previewCaption")}
          </p>
        </div>

        <div className="md:col-span-7 flex flex-col gap-4 md:gap-5">
          <h3
            id={headingId}
            className="font-league font-black leading-[0.85] tracking-[-0.04em] text-[clamp(2.75rem,9vw,7.5rem)] break-words"
          >
            {t("title")}
          </h3>
          <p className="font-space text-space-p-small text-secondary/70">
            {t("role")} · {t("period")}
          </p>
          <p className="font-space text-space-h3 max-w-[30ch]">{t("headline")}</p>

          <Link
            href={`/work/${entry.slug}`}
            className="self-start inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3 font-space text-space-p text-neutral transition-colors hover:bg-primary focus-visible:outline-primary"
          >
            {tLabels("exploreCaseStudy")}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">: {t("title")}</span>
          </Link>

          <ul className="flex flex-wrap gap-2" aria-label={tLabels("stack")}>
            {disciplines.map((d) => (
              <li
                key={d}
                className="rounded-full border border-secondary/40 px-3 py-1 font-space text-[0.7rem] uppercase tracking-[0.12em]"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
