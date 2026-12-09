import { useTranslations } from "next-intl";
import { visibleExperiments } from "@/lib/content/lab";
import LabExperience from "./LabExperience";
import { pad, type LabStudy } from "./labStudy";

/** First sentence of a paragraph: the short description when there is no subtitle. */
const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

/**
 * Design Engineering Lab. The copy of every visible study is resolved here,
 * on the server; LabExperience decides how the section is explored.
 */
export default function LabSection() {
  const t = useTranslations("lab");
  const experiments = visibleExperiments();
  if (experiments.length === 0) return null;

  const studies: LabStudy[] = experiments.map((experiment) => {
    const key = `experiments.${experiment.messageKey}`;
    const optional = (field: string) => (t.has(`${key}.${field}`) ? t(`${key}.${field}`) : undefined);
    const concept = t(`${key}.concept`);
    const subtitle = optional("subtitle");
    return {
      slug: experiment.slug,
      stage: experiment.stage,
      sourceHref: experiment.sourceHref,
      title: t(`${key}.title`),
      category: optional("category"),
      subtitle,
      concept,
      summary: subtitle ?? firstSentence(concept),
      instructions: t(`${key}.instructions`),
      notes: t.raw(`${key}.notes`) as string[],
      techniques: t.raw(`${key}.techniques`) as string[],
    };
  });

  return (
    <LabExperience
      studies={studies}
      header={{
        eyebrow: t("eyebrow"),
        title: t("title"),
        intro: t("intro"),
        count: `${pad(studies.length)} ${t("labels.studies", { count: studies.length })}`,
      }}
    />
  );
}
