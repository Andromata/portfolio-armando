import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  publishedCaseStudies,
  publishedMedia,
  type WorkEntry,
} from "@/lib/content/work";
import { CaseMediaGrid } from "./CaseMedia";
import CaseStudyVisual from "./CaseStudyVisual";
import { projectCompositions } from "../projects";

const surfaces = {
  light: { accent: "text-primary", headerBand: "bg-secondary text-neutral", headerAccent: "text-primary" },
  dark: { accent: "text-secondary", headerBand: "bg-secondary text-neutral", headerAccent: "text-highlights" },
} as const;

const container = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

/** Server-rendered case study. Copy from messages, media only when published. */
export default function CaseStudy({ entry }: { entry: WorkEntry }) {
  // Projects with their own composition use the visual narrative; the rest keep the editorial layout.
  if (projectCompositions[entry.slug]?.HeaderGraphic) return <CaseStudyVisual entry={entry} />;
  return <CaseStudyClassic entry={entry} />;
}

function CaseStudyClassic({ entry }: { entry: WorkEntry }) {
  const t = useTranslations(`work.projects.${entry.slug}`);
  const tLabels = useTranslations("work.labels");
  const s = surfaces[entry.surface];
  const all = publishedCaseStudies();
  const position = all.findIndex((w) => w.slug === entry.slug);
  const next = all.length > 1 ? all[(position + 1) % all.length] : null;
  const tNext = useTranslations("work.projects");
  const tags = t.raw("tags") as string[];

  return (
    <article className="bg-background text-secondary">
      {/* Header */}
      <header className={`${s.headerBand} pt-32 md:pt-40 pb-16 md:pb-24`}>
        <div className={`${container} grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10`}>
          <div className="md:col-span-12">
            <Link
              href="/#work"
              className="font-space text-space-p-small text-neutral/70 hover:text-neutral transition-colors"
            >
              <span aria-hidden="true">← </span>
              {tLabels("backToWork")}
            </Link>
          </div>
          <div className="md:col-span-9 flex flex-col gap-6">
            <p className={`font-space text-space-p-small uppercase tracking-[0.2em] ${s.headerAccent}`}>
              {tLabels("caseStudy")} / {String(position + 1).padStart(2, "0")}
            </p>
            <h1 className="font-league font-black leading-[0.85] tracking-[-0.04em] text-[clamp(3.25rem,13vw,11rem)] break-words">
              {t("title")}
            </h1>
            <p className="font-space text-space-h2 max-w-[28ch]">{t("headline")}</p>
          </div>
          <dl className="md:col-span-3 md:self-end grid grid-cols-[auto_1fr] md:grid-cols-1 gap-x-4 gap-y-1 font-space text-space-p-small border-t border-neutral/20 pt-4">
            <dt className="text-neutral/60">{tLabels("role")}</dt>
            <dd className="md:mb-3">{t("role")}</dd>
            <dt className="text-neutral/60">{tLabels("period")}</dt>
            <dd className="md:mb-3">{t("period")}</dd>
            <dt className="text-neutral/60">{tLabels("industry")}</dt>
            <dd className="md:mb-3">{t("industry")}</dd>
            <dt className="text-neutral/60">{tLabels("type")}</dt>
            <dd className="md:mb-3">{t("type")}</dd>
            {t.has("status") && (
              <>
                <dt className="text-neutral/60">{tLabels("status")}</dt>
                <dd className={s.headerAccent}>{t("status")}</dd>
              </>
            )}
          </dl>
        </div>
      </header>

      {/* Overview */}
      <section aria-labelledby="overview-title" className={`${container} py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-6`}>
        <h2
          id="overview-title"
          className="md:col-span-3 font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70"
        >
          {tLabels("overview")}
        </h2>
        <div className="md:col-span-9 flex flex-col gap-6">
          <p className="font-space text-space-h3 max-w-[48ch]">{t("overview")}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-space text-space-p-small">
            {tags.map((tag, i) => (
              <li key={tag}>
                {tag}
                {i < tags.length - 1 && <span aria-hidden="true" className="ml-3 text-secondary/50">·</span>}
              </li>
            ))}
          </ul>
          {t.has("note") && (
            <p className="font-space text-space-p border-l-4 border-primary pl-4 max-w-[60ch]">{t("note")}</p>
          )}
        </div>
      </section>

      {/* Chapters */}
      {entry.chapters.map((chapter, i) => {
        const headingId = `chapter-${chapter}`;
        const points = t.raw(`chapters.${chapter}.points`) as string[];
        const media = publishedMedia(entry, chapter);
        return (
          <section
            key={chapter}
            aria-labelledby={headingId}
            className={`${container} py-16 md:py-24 border-t border-secondary/20 grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-8`}
          >
            <div className="md:col-span-3 flex flex-col gap-3">
              <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-secondary/70">
                {tLabels("chapter")} {String(i + 1).padStart(2, "0")}
              </p>
              <span
                aria-hidden="true"
                className={`font-league font-black leading-[0.8] tracking-[-0.06em] text-[clamp(4rem,9vw,8rem)] ${s.accent}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-space text-space-p-small text-secondary/70">{t(`chapters.${chapter}.tags`)}</p>
            </div>
            <div className="md:col-span-9 flex flex-col gap-8">
              <h2
                id={headingId}
                className="font-league font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(2rem,5vw,4rem)] max-w-[18ch]"
              >
                {t(`chapters.${chapter}.title`)}
              </h2>
              <p className="font-space text-space-h3 max-w-[40ch]">{t(`chapters.${chapter}.lead`)}</p>
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 border-t border-secondary/20">
                {points.map((point, n) => (
                  <li
                    key={n}
                    className="grid grid-cols-[2.5rem_1fr] gap-2 py-4 border-b border-secondary/20 font-space text-space-p"
                  >
                    <span aria-hidden="true" className="font-space text-space-p-small text-secondary/60 pt-1">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <CaseMediaGrid slug={entry.slug} media={media} />
            </div>
          </section>
        );
      })}

      {/* Stack + navigation */}
      <footer className="bg-secondary text-neutral">
        <div className={`${container} py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-6`}>
          <p className="md:col-span-3 font-space text-space-p-small uppercase tracking-[0.2em] text-neutral/60">
            {tLabels("stack")}
          </p>
          <p className="md:col-span-9 font-space text-space-p">{entry.stack.join(" · ")}</p>
        </div>
        {next && next.slug !== entry.slug && (
          <div className="border-t border-neutral/15">
            <Link
              href={`/work/${next.slug}`}
              className={`${container} group flex flex-col gap-2 py-16 md:py-24`}
            >
              <span className="font-space text-space-p-small uppercase tracking-[0.2em] text-neutral/60">
                {tLabels("nextCase")}
              </span>
              <span className="font-league font-black leading-[0.85] tracking-[-0.04em] text-[clamp(3rem,10vw,8rem)] group-hover:text-primary transition-colors">
                {tNext(`${next.slug}.title`)} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        )}
      </footer>
    </article>
  );
}
