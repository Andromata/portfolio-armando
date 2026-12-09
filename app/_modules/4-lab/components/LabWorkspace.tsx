"use client";

import { useTranslations } from "next-intl";

import type { LabController } from "../hooks/useLabController";
import LabIndex from "./LabIndex";
import { LabPager, LabSelector } from "./LabSelector";
import LabStage from "./LabStage";
import { pad, type LabStudy } from "./labStudy";

export const STAGE_ID = "lab-stage";

export interface StageRefs {
  frame: React.RefObject<HTMLDivElement | null>;
  slots: React.RefObject<HTMLDivElement | null>;
  shutter: React.RefObject<HTMLDivElement | null>;
}

const disclosureSummary =
  "cursor-pointer list-none flex items-center justify-between gap-4 py-4 font-space text-space-p-small uppercase tracking-[0.15em] text-highlights focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden";

/**
 * Design Engineering Lab as one instrument: an index (desktop) or a selector
 * (mobile), a shared stage with the Shutter Transition, and the documentation
 * of the shown study, with the long-form notes folded away.
 */
export default function LabWorkspace({
  studies,
  controller,
  stage,
}: {
  studies: LabStudy[];
  controller: LabController;
  stage: StageRefs;
}) {
  const t = useTranslations("lab.labels");
  const { requestedIndex, shownIndex, visited, select, go } = controller;
  const shown = studies[shownIndex];
  const count = studies.length;
  const pagerLabels = { prev: t("prev"), next: t("next") };

  return (
    <div className="flex flex-col gap-6 border-t border-neutral/15 pt-8">
      {/* The sticky index is bounded by this row, so it never rides over the pager below. */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 xl:gap-x-12 gap-y-6">
        <LabIndex
          studies={studies}
          requestedIndex={requestedIndex}
          stageId={STAGE_ID}
          onSelect={select}
          labels={{ index: t("index"), indexLabel: t("indexLabel") }}
          className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 lg:self-start"
        />

        <div className="lg:col-span-9 flex flex-col gap-6 min-w-0">
          <LabSelector
            studies={studies}
            requestedIndex={requestedIndex}
            stageId={STAGE_ID}
            onSelect={select}
            label={t("select")}
            className="lg:hidden"
          />

          <LabStage
            id={STAGE_ID}
            studies={studies}
            shownIndex={shownIndex}
            requestedIndex={requestedIndex}
            visited={visited}
            frameRef={stage.frame}
            slotsRef={stage.slots}
            shutterRef={stage.shutter}
            labels={{
              study: t("study", { number: pad(shownIndex + 1) }),
              live: t("live"),
              region: t("stage", {
                number: pad(shownIndex + 1),
                title: shown.title,
              }),
            }}
          />

          <LabPager
            count={count}
            requestedIndex={requestedIndex}
            onStep={go}
            variant="dots"
            labels={pagerLabels}
            className="lg:hidden"
          />

          <div className="flex flex-col gap-4 max-w-[68ch]">
            <div className="overflow-hidden">
              <h3
                data-lab-reveal
                className="font-league font-bold leading-[1] tracking-[-0.03em] text-[clamp(1.75rem,3.2vw,2.75rem)] pb-1"
              >
                {shown.title}
              </h3>
            </div>
            {shown.subtitle && (
              <p className="font-space text-space-p text-neutral/70 -mt-2">
                {shown.subtitle}
              </p>
            )}
            <p className="hidden lg:block font-space text-space-p text-neutral/85">
              {shown.concept}
            </p>

            <div className="flex flex-col gap-1">
              <h4 className="font-space text-space-p-small uppercase tracking-[0.15em] text-highlights">
                {t("instructions")}
              </h4>
              <p className="font-space text-space-p-small text-neutral/85">
                {shown.instructions}
              </p>
              <p className="hidden motion-reduce:block font-space text-space-p-small text-neutral/60">
                {t("reducedMotion")}
              </p>
            </div>

            <div className="border-t border-neutral/15">
              <details className="group/about lg:hidden border-b border-neutral/15">
                <summary className={disclosureSummary}>
                  {t("about")}
                  <span
                    aria-hidden="true"
                    className="text-neutral transition-transform group-open/about:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 font-space text-space-p text-neutral/85">
                  {shown.concept}
                </p>
              </details>
              <details className="group/notes border-b border-neutral/15">
                <summary className={disclosureSummary}>
                  {t("notes")}
                  <span
                    aria-hidden="true"
                    className="text-neutral transition-transform group-open/notes:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-4 flex flex-col gap-3 font-space text-space-p-small text-neutral/80">
                  <p className="text-neutral/65">
                    <span className="sr-only">{t("techniques")}: </span>
                    {shown.techniques.join(" · ")}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {shown.notes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </div>

            {shown.sourceHref && (
              <a
                href={shown.sourceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start font-space text-space-p-small border-b border-neutral/40 hover:border-primary transition-colors"
              >
                {t("source")} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <LabPager
        count={count}
        requestedIndex={requestedIndex}
        onStep={go}
        variant="counter"
        labels={pagerLabels}
        className="hidden lg:flex border-t border-neutral/15 pt-6 mt-4"
      />
    </div>
  );
}
