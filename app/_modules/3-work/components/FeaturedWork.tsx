import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { previewMedia, type WorkEntry } from "@/lib/content/work";

const surfaces = {
  light: {
    band: "bg-background text-secondary",
    accent: "text-primary",
    rule: "border-secondary/25",
    muted: "text-secondary/70",
    link: "bg-secondary text-neutral hover:bg-primary",
  },
  dark: {
    band: "bg-secondary text-neutral",
    accent: "text-highlights",
    rule: "border-neutral/20",
    muted: "text-neutral/65",
    link: "bg-neutral text-secondary hover:bg-highlights",
  },
} as const;

/**
 * Featured project as an editorial band. Asymmetric 12-column composition:
 * index + meta in a narrow column, title and chapters in a wide one.
 * Dark entries mirror the composition so consecutive projects read as distinct pieces.
 */
export default function FeaturedWork({ entry, index }: { entry: WorkEntry; index: number }) {
  const t = useTranslations(`work.projects.${entry.slug}`);
  const tLabels = useTranslations("work.labels");
  const tWork = useTranslations("work");
  const s = surfaces[entry.surface];
  const mirrored = entry.surface === "dark";
  const number = String(index + 1).padStart(2, "0");
  const tags = t.raw("tags") as string[];
  const media = previewMedia(entry);
  const headingId = `work-${entry.slug}-title`;

  return (
    <article aria-labelledby={headingId} data-nav-surface={entry.surface} className={`${s.band} px-5 md:px-10 lg:px-16 py-16 md:py-24`}>
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10">
        {/* Meta column */}
        <div
          className={`md:col-span-4 lg:col-span-3 flex flex-col gap-6 ${
            mirrored ? "md:order-2 md:col-start-9 lg:col-start-10" : ""
          }`}
        >
          <p className={`font-space text-space-p-small uppercase tracking-[0.2em] ${s.muted}`}>
            {tWork("eyebrow")} / {number}
          </p>
          <span
            aria-hidden="true"
            className={`font-league font-black leading-[0.8] tracking-[-0.06em] text-[clamp(5rem,14vw,11rem)] ${s.accent}`}
          >
            {number}
          </span>
          <dl className={`grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 font-space text-space-p-small border-t ${s.rule} pt-4`}>
            <dt className={s.muted}>{tLabels("period")}</dt>
            <dd>{t("period")}</dd>
            <dt className={s.muted}>{tLabels("industry")}</dt>
            <dd>{t("industry")}</dd>
            <dt className={s.muted}>{tLabels("role")}</dt>
            <dd>{t("role")}</dd>
            {t.has("status") && (
              <>
                <dt className={s.muted}>{tLabels("status")}</dt>
                <dd className={s.accent}>{t("status")}</dd>
              </>
            )}
          </dl>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-space text-space-p-small" aria-label={tLabels("stack")}>
            {tags.map((tag, i) => (
              <li key={tag} className="whitespace-nowrap">
                {tag}
                {i < tags.length - 1 && <span aria-hidden="true" className={`ml-3 ${s.muted}`}>·</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* Narrative column */}
        <div
          className={`md:col-span-8 lg:col-span-8 flex flex-col gap-8 ${
            mirrored ? "md:order-1 md:col-start-1" : "lg:col-start-5"
          }`}
        >
          <h3
            id={headingId}
            className="font-league font-black leading-[0.85] tracking-[-0.04em] text-[clamp(3rem,11vw,9rem)] break-words"
          >
            {t("title")}
          </h3>
          <p className="font-space text-space-h3 max-w-[32ch]">{t("headline")}</p>
          <p className={`font-space text-space-p max-w-[60ch] ${s.muted}`}>{t("summary")}</p>

          {media && (
            <Image
              src={media.src!}
              width={media.width!}
              height={media.height!}
              alt={t(`media.${media.id}.alt`)}
              sizes="(min-width: 768px) 66vw, 100vw"
              className="w-full h-auto"
            />
          )}

          {entry.chapters.length > 0 && (
            <ol className={`border-t ${s.rule}`}>
              {entry.chapters.map((chapter, i) => (
                <li
                  key={chapter}
                  className={`flex flex-col gap-1 md:grid md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-x-6 py-4 border-b ${s.rule}`}
                >
                  <span className={`font-space text-space-p-small uppercase tracking-[0.15em] ${s.accent}`}>
                    {tLabels("chapter")} {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-space text-space-p font-medium">{t(`chapters.${chapter}.title`)}</span>
                  <span className={`font-space text-space-p-small ${s.muted}`}>
                    {t(`chapters.${chapter}.tags`)}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {entry.caseStudy === "published" && (
            <Link
              href={`/work/${entry.slug}`}
              className={`self-start inline-flex items-center gap-3 rounded-full px-6 py-3 font-space text-space-p transition-colors ${s.link}`}
            >
              {tLabels("readCaseStudy")}
              <span aria-hidden="true">→</span>
              <span className="sr-only">: {t("title")}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
