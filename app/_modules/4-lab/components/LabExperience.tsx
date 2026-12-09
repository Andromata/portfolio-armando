"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { scrollToSection } from "@/lib/scroll";
import { LAB_SCROLL, LAB_WORDS, PINNED_QUERY, ROOMY_QUERY } from "../labConfig";
import { useLabController } from "../hooks/useLabController";
import { useLabEntrance } from "../hooks/useLabEntrance";
import { useLabScroll } from "../hooks/useLabScroll";
import { useMediaQuery } from "../hooks/useMediaQuery";
import LabIndex from "./LabIndex";
import LabPanel from "./LabPanel";
import { LabSelector } from "./LabSelector";
import LabStage from "./LabStage";
import LabWorkspace, { STAGE_ID } from "./LabWorkspace";
import { pad, type LabStudy } from "./labStudy";

const container = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";
/** Space kept clear for the global navbar above the Lab topbar. */
const NAV_CLEARANCE = "pt-[68px] lg:pt-24";

export interface LabHeaderCopy {
  eyebrow: string;
  title: string;
  intro: string;
  count: string;
}

const wordClass = "font-league font-black uppercase leading-[0.86] tracking-[-0.04em] whitespace-nowrap";

function Words({ kind }: { kind: "big" | "small" }) {
  return (
    <>
      {LAB_WORDS.map((word, i) => (
        <span key={word} data-lab-word={kind} className={`${kind === "big" ? "block" : "inline-block"} ${wordClass}`}>
          {word}
          {i === LAB_WORDS.length - 1 && <span className="text-primary">.</span>}
        </span>
      ))}
    </>
  );
}

/**
 * Design Engineering Lab: the section shell.
 *
 * Pinned (default where motion and height allow): a monumental title scrubs
 * into a compact topbar, then the workspace holds while scroll steps through
 * the studies, each change played by the shutter. Flow (reduced motion, very
 * short viewports): the same studies in normal document flow.
 * Both share one controller, one stage and the same experiment components.
 */
export default function LabExperience({ studies, header }: { studies: LabStudy[]; header: LabHeaderCopy }) {
  const t = useTranslations("lab.labels");
  const pinned = useMediaQuery(PINNED_QUERY);
  const roomy = useMediaQuery(ROOMY_QUERY);
  const count = studies.length;

  const sectionRef = useRef<HTMLElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef<HTMLDivElement>(null);
  const shutterRef = useRef<HTMLDivElement>(null);
  const stage = { frame: frameRef, slots: slotsRef, shutter: shutterRef };

  const controller = useLabController(
    studies.map((s) => s.slug),
    { ...stage, scope: scopeRef }
  );
  const { requestedIndex, shownIndex, visited, settledIndex, select, getRequested } = controller;

  const scroll = useLabScroll({ enabled: pinned, sectionRef, progressRef, count, select, getRequested });
  useLabEntrance({ enabled: pinned, sectionRef, rootRef, boxRef, enterRef });

  // The section changes height between modes: re-measure every trigger below it.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pinned]);

  const [panelOpen, setPanelOpen] = useState(false);
  const [settingsEl, setSettingsEl] = useState<HTMLDivElement | null>(null);
  const portalSettings = pinned && !roomy;
  const openPanel = () => {
    setPanelOpen(true);
    scroll.setPanelLock(true);
  };
  const closePanel = useCallback(() => {
    setPanelOpen(false);
    scroll.setPanelLock(false);
  }, [scroll]);

  /** A gesture owned by an experiment (slider drag, demo drag) suspends navigation until it ends. */
  const onPointerDown = (e: React.PointerEvent) => {
    const target = e.target as Element;
    if (!target.closest('input[type="range"], [data-lab-gesture]')) return;
    scroll.setGestureLock(true);
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      target.removeEventListener("lostpointercapture", release);
      window.setTimeout(() => scroll.setGestureLock(false), LAB_SCROLL.gestureRelease);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    target.addEventListener("lostpointercapture", release);
  };

  /** Keyboard focus entering the workspace from outside its range brings the scroll to the study. */
  const onFocus = (e: React.FocusEvent) => {
    if ((e.target as Element).matches(":focus-visible") && scroll.outsideRange()) {
      scroll.scrollToStudy(getRequested());
    }
  };

  const skip = (
    <a
      href="#about"
      onClick={(e) => {
        e.preventDefault();
        scrollToSection("about", { updateHash: true });
      }}
      className="inline-flex items-center gap-1.5 text-neutral hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    >
      {t("skip")} <span aria-hidden="true">↘</span>
    </a>
  );

  const shown = studies[shownIndex];
  const announcement =
    settledIndex === null
      ? ""
      : t("announce", { current: settledIndex + 1, total: count, title: studies[settledIndex].title });

  const stageLabels = {
    study: t("study", { number: pad(shownIndex + 1) }),
    live: t("live"),
    region: t("stage", { number: pad(shownIndex + 1), title: shown.title }),
  };

  return (
    <section
      id="lab"
      ref={sectionRef}
      aria-labelledby="lab-title"
      className="bg-secondary text-neutral"
      style={
        pinned
          ? { height: `calc(100vh + ${LAB_SCROLL.entranceVh + count * LAB_SCROLL.studyVh}vh)` }
          : undefined
      }
    >
      <div ref={scopeRef} className={pinned ? "sticky top-0 h-[100svh] overflow-clip" : undefined}>
        {pinned ? (
          <div ref={rootRef} className={`${container} ${NAV_CLEARANCE} relative h-full flex flex-col pb-3 lg:pb-6 gap-3 lg:gap-5`}>
            {/* Local topbar: below the global navbar, never over it. */}
            <div className="relative shrink-0 flex items-center justify-between gap-4 pb-3">
              <span data-lab-chrome aria-hidden="true" className="absolute left-0 right-0 bottom-0 h-px bg-neutral/15" />
              <h2 id="lab-title" className="text-[clamp(1.05rem,4.6vw,1.6rem)] lg:text-[clamp(1.25rem,1.9vw,2rem)]">
                <span className="sr-only">{header.title}</span>
                <span aria-hidden="true" className="inline-flex gap-[0.25em]">
                  <Words kind="small" />
                </span>
              </h2>
              <div
                data-lab-chrome
                className="hidden lg:flex items-center gap-6 font-space text-space-p-small uppercase tracking-[0.2em]"
              >
                <span className="tabular-nums text-neutral/70">
                  {pad(requestedIndex + 1)} / {pad(count)}
                </span>
                {skip}
              </div>
              <span
                ref={progressRef}
                data-lab-chrome
                aria-hidden="true"
                style={{ transform: "scaleX(0)" }}
                className="absolute left-0 right-0 bottom-0 h-px bg-primary origin-left"
              />
            </div>

            <div
              ref={enterRef}
              onPointerDownCapture={onPointerDown}
              onFocusCapture={onFocus}
              className="flex-1 min-h-0 flex flex-col gap-3 lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-x-8"
            >
              <aside className="hidden lg:flex lg:col-span-3 flex-col gap-5 min-h-0">
                <LabIndex
                  studies={studies}
                  requestedIndex={requestedIndex}
                  stageId={STAGE_ID}
                  onSelect={scroll.selectAndScroll}
                  labels={{ index: t("index"), indexLabel: t("indexLabel") }}
                  dense
                />
                <div className="flex flex-col gap-3 min-w-0">
                  <div className="overflow-hidden">
                    <h3
                      data-lab-reveal
                      className="font-league font-bold leading-[1] tracking-[-0.03em] text-[clamp(1.4rem,1.9vw,1.9rem)] pb-0.5"
                    >
                      {shown.title}
                    </h3>
                  </div>
                  <p className="font-space text-space-p-small text-neutral/75">{shown.summary}</p>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-space text-space-p-small uppercase tracking-[0.15em] text-highlights">
                      {t("instructions")}
                    </h4>
                    <p className="font-space text-space-p-small text-neutral/85">{shown.instructions}</p>
                  </div>
                  <button
                    type="button"
                    onClick={openPanel}
                    aria-haspopup="dialog"
                    className="self-start flex items-center gap-2 font-space text-space-p-small uppercase tracking-[0.15em] text-highlights border-b border-highlights/40 hover:border-highlights pb-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {portalSettings ? t("settings") : t("notes")} <span aria-hidden="true">+</span>
                  </button>
                </div>
              </aside>

              <div className="flex-1 min-h-0 flex flex-col gap-3 lg:col-span-9">
                <LabSelector
                  studies={studies}
                  requestedIndex={requestedIndex}
                  stageId={STAGE_ID}
                  onSelect={scroll.selectAndScroll}
                  label={t("select")}
                  compact
                  className="lg:hidden"
                />
                <LabStage
                  id={STAGE_ID}
                  studies={studies}
                  shownIndex={shownIndex}
                  requestedIndex={requestedIndex}
                  visited={visited}
                  frameRef={frameRef}
                  slotsRef={slotsRef}
                  shutterRef={shutterRef}
                  labels={stageLabels}
                  fill
                  settingsTarget={portalSettings ? settingsEl : null}
                />
                <div className="lg:hidden shrink-0 flex items-center justify-between gap-3 font-space text-[0.72rem] uppercase tracking-[0.15em]">
                  <span className="tabular-nums text-neutral/70">
                    {pad(requestedIndex + 1)} / {pad(count)}
                  </span>
                  <button
                    type="button"
                    onClick={openPanel}
                    aria-haspopup="dialog"
                    className="flex items-center gap-1.5 border border-neutral/30 rounded-full px-3 py-1.5 hover:border-primary hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {t("settings")} <span aria-hidden="true">≡</span>
                  </button>
                  {skip}
                </div>
              </div>
            </div>

            {/* The monumental title. Decorative: the h2 above carries the name. */}
            <div
              ref={boxRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-5 right-5 md:left-10 md:right-10 lg:left-16 lg:right-16 top-[68px] lg:top-24 bottom-[6svh] flex flex-col items-center justify-center"
            >
              <Words kind="big" />
            </div>
          </div>
        ) : (
          <div className={`${container} pt-24 md:pt-32 pb-24 md:pb-32 flex flex-col gap-10 md:gap-12`}>
            <header className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-8 flex flex-col gap-4 min-w-0">
                <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-highlights">
                  {header.eyebrow}
                </p>
                <h2
                  id="lab-title"
                  className="font-league font-black uppercase leading-[0.85] tracking-[-0.05em] text-[clamp(2.5rem,8vw,7.5rem)] break-words"
                >
                  {header.title}
                  <span aria-hidden="true" className="text-primary">.</span>
                </h2>
              </div>
              <div className="md:col-span-4 flex flex-col gap-3 md:items-end md:text-right">
                <p className="font-space text-space-p-small uppercase tracking-[0.2em] text-highlights tabular-nums">
                  {header.count}
                </p>
                <p className="font-space text-space-p text-neutral/75 max-w-[38ch]">{header.intro}</p>
                <span className="font-space text-space-p-small uppercase tracking-[0.2em]">{skip}</span>
              </div>
            </header>
            <LabWorkspace studies={studies} controller={controller} stage={stage} />
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {pinned && (
        <LabPanel
          open={panelOpen}
          onClose={closePanel}
          study={shown}
          title={portalSettings ? t("settings") : t("notes")}
          settingsRef={setSettingsEl}
          labels={{
            close: t("close"),
            about: t("about"),
            instructions: t("instructions"),
            notes: t("notes"),
            techniques: t("techniques"),
            source: t("source"),
          }}
        />
      )}
    </section>
  );
}
