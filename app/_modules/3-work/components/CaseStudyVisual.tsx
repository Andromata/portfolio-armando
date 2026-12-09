import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { previewMedia, publishedCaseStudies, publishedMedia, type ChapterId, type WorkEntry } from "@/lib/content/work";
import { CaseMediaGrid } from "./CaseMedia";
import ChapterNav from "./ChapterNav";
import TechnicalDetails from "./TechnicalDetails";
import { projectCompositions } from "../projects";

const container = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

type Tone = "light" | "dark";
const tones = {
  light: { band: "bg-background text-secondary", accent: "text-primary", muted: "text-secondary/70", rule: "border-secondary/20" },
  dark: { band: "bg-secondary text-neutral", accent: "text-highlights", muted: "text-neutral/65", rule: "border-neutral/20" },
} as const;

/** Each chapter gets its own composition: tone and arrangement differ, not just the copy. */
const chapterTone: Record<ChapterId, Tone> = { one: "dark", two: "light", three: "light" };

/**
 * Case study for projects with their own composition: a compact header with a
 * showcase, contextual chapter navigation, and one visual narrative per
 * chapter (challenge, contribution, demonstration, optional details).
 * Free vertical reading; no pinning.
 */
export default function CaseStudyVisual({ entry }: { entry: WorkEntry }) {
  const t = useTranslations(`work.projects.${entry.slug}`);
  const tLabels = useTranslations("work.labels");
  const tNext = useTranslations("work.projects");
  const composition = projectCompositions[entry.slug] ?? {};
  const all = publishedCaseStudies();
  const position = all.findIndex((w) => w.slug === entry.slug);
  const next = all.length > 1 ? all[(position + 1) % all.length] : null;
  const hero = previewMedia(entry);

  const items = entry.chapters.map((chapter, i) => ({
    id: `chapter-${chapter}`,
    number: String(i + 1).padStart(2, "0"),
    label: t(`chapters.${chapter}.short`),
  }));

  return (
    <article className="bg-background text-secondary">
      {/* Header: name, positioning, facts, showcase */}
      <header className={`${container} pt-24 md:pt-28 pb-8 md:pb-10 flex flex-col gap-6`}>
        <Link href="/#work" className="self-start font-space text-ed-body-sm text-secondary/70 hover:text-secondary transition-colors">
          <span aria-hidden="true">← </span>
          {tLabels("backToWork")}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-6 lg:items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <p className="font-space text-ed-eyebrow uppercase text-primary">
              {tLabels("caseStudy")} / {String(position + 1).padStart(2, "0")}
            </p>
            <h1 className="font-league text-ed-display break-words">
              {t("title")}
            </h1>
            <p className="font-space text-ed-lead max-w-[34ch]">{t("headline")}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p aria-hidden="true" className="font-league text-ed-demo uppercase text-secondary/40">
              {t("tagline")}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-space text-ed-body-sm border-t border-secondary/20 pt-3">
              <dt className="text-secondary/60">{tLabels("role")}</dt>
              <dd>{t("role")}</dd>
              <dt className="text-secondary/60">{tLabels("period")}</dt>
              <dd>{t("period")}</dd>
              <dt className="text-secondary/60">{tLabels("industry")}</dt>
              <dd>{t("industry")}</dd>
            </dl>
          </div>
        </div>

        {hero && (
          <div className="bg-secondary text-neutral">
            <Image
              src={hero.src!}
              width={hero.width!}
              height={hero.height!}
              alt={t(`media.${hero.id}.alt`)}
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="w-full h-auto"
            />
          </div>
        )}

      </header>

      {/* Contextual chapter navigation, then the chapters */}
      <div>
        <ChapterNav items={items} label={tLabels("chaptersNav")} />

        {entry.chapters.map((chapter, i) => {
          const tone = tones[chapterTone[chapter]];
          const Demo = composition.chapterDemos?.[chapter];
          const points = t.raw(`chapters.${chapter}.points`) as string[];
          const media = publishedMedia(entry, chapter);
          const id = `chapter-${chapter}`;
          const number = String(i + 1).padStart(2, "0");
          const dark = chapterTone[chapter] === "dark";

          const head = (
            <div className="flex items-center gap-5 md:gap-8">
              <span aria-hidden="true" className={`font-league text-ed-index shrink-0 ${tone.accent}`}>
                {number}
              </span>
              <div className={`flex flex-col gap-3 border-l ${tone.rule} pl-5 md:pl-8 min-w-0`}>
                <p className={`font-space text-ed-eyebrow uppercase ${tone.accent}`}>
                  {tLabels("chapter")} {number} · {t(`chapters.${chapter}.tags`)}
                </p>
                <h2 id={`${id}-title`} className="font-league text-ed-chapter max-w-[24ch]">
                  {t(`chapters.${chapter}.title`)}
                  <span aria-hidden="true" className="text-primary">.</span>
                </h2>
              </div>
            </div>
          );

          const copy = (
            <dl className="grid gap-6 md:grid-cols-2 md:gap-0 font-space">
              <div className="md:pr-8">
                <dt className={`text-ed-eyebrow uppercase ${tone.accent}`}>{tLabels("challenge")}</dt>
                <dd className="text-ed-body max-w-[52ch] mt-1">{t(`chapters.${chapter}.challenge`)}</dd>
              </div>
              <div className={`md:border-l ${tone.rule} md:pl-8`}>
                <dt className={`text-ed-eyebrow uppercase ${tone.accent}`}>{tLabels("contribution")}</dt>
                <dd className="text-ed-body max-w-[52ch] mt-1">{t(`chapters.${chapter}.contribution`)}</dd>
              </div>
            </dl>
          );

          return (
            <section
              key={chapter}
              id={id}
              aria-labelledby={`${id}-title`}
              data-nav-surface={chapterTone[chapter]}
              className={`${tone.band} py-12 md:py-20 ${i > 0 ? `border-t ${tone.rule}` : ""}`}
            >
              <div className={`${container} flex flex-col gap-8 md:gap-10`}>
                {head}
                {copy}
                {Demo && (
                  <div className={`border-t ${tone.rule} pt-8 md:pt-10`}>
                    <Demo />
                  </div>
                )}
                <div className="flex flex-col gap-6">
                  <CaseMediaGrid slug={entry.slug} media={media} />
                  <TechnicalDetails label={tLabels("details")} points={points} tone={dark ? "dark" : "light"} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <footer className="bg-secondary text-neutral">
        <div className={`${container} py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-4`}>
          <p className="md:col-span-3 font-space text-ed-eyebrow uppercase text-neutral/60">{tLabels("stack")}</p>
          <p className="md:col-span-9 font-space text-ed-body">{entry.stack.join(" · ")}</p>
        </div>
        {next && next.slug !== entry.slug && (
          <div className="border-t border-neutral/15">
            <Link href={`/work/${next.slug}`} className={`${container} group flex flex-col gap-2 py-12 md:py-20`}>
              <span className="font-space text-ed-eyebrow uppercase text-neutral/60">{tLabels("nextCase")}</span>
              <span className="font-league text-ed-display group-hover:text-primary transition-colors">
                {tNext(`${next.slug}.title`)} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        )}
      </footer>
    </article>
  );
}
