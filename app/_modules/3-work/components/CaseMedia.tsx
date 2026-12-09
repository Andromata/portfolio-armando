import Image from "next/image";
import { useTranslations } from "next-intl";
import type { WorkMedia } from "@/lib/content/work";

const spanClass: Record<NonNullable<WorkMedia["span"]>, string> = {
  full: "md:col-span-12",
  wide: "md:col-span-8",
  narrow: "md:col-span-4",
};

/**
 * Renders published media only. Callers pass already-filtered assets
 * (see publishedMedia), so nothing here renders an empty frame.
 */
export function CaseMediaGrid({ slug, media }: { slug: string; media: WorkMedia[] }) {
  if (media.length === 0) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
      {media.map((item) => (
        <CaseMediaItem key={item.id} slug={slug} item={item} />
      ))}
    </div>
  );
}

function CaseMediaItem({ slug, item }: { slug: string; item: WorkMedia }) {
  const t = useTranslations(`work.projects.${slug}.media.${item.id}`);
  const span = spanClass[item.span ?? "full"];
  const caption = t.has("caption") ? t("caption") : null;

  return (
    <figure className={`${span} flex flex-col gap-2`}>
      {item.kind === "code" ? (
        <pre className="overflow-x-auto bg-secondary text-neutral p-5 text-sm font-mono leading-relaxed">
          <code>{t("code")}</code>
        </pre>
      ) : item.kind === "video" ? (
        <video
          src={item.src}
          width={item.width}
          height={item.height}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={t("alt")}
          className="w-full h-auto bg-secondary"
        />
      ) : (
        <Image
          src={item.src!}
          width={item.width!}
          height={item.height!}
          alt={t("alt")}
          sizes="(min-width: 768px) 66vw, 100vw"
          className="w-full h-auto bg-secondary"
        />
      )}
      {caption && <figcaption className="font-space text-space-p-small opacity-70">{caption}</figcaption>}
    </figure>
  );
}
