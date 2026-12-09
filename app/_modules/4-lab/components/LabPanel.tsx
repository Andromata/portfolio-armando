"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { LabStudy } from "./labStudy";

interface LabPanelProps {
  open: boolean;
  onClose: () => void;
  study: LabStudy;
  /** Heading: "Settings" when it carries controls, "Technical notes" otherwise. */
  title: string;
  /** Receives the slot the shown study portals its advanced controls into. */
  settingsRef: (el: HTMLDivElement | null) => void;
  labels: { close: string; about: string; instructions: string; notes: string; techniques: string; source: string };
}

const summaryClass =
  "cursor-pointer list-none flex items-center justify-between gap-4 py-3 font-space text-space-p-small uppercase tracking-[0.15em] text-highlights focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden";

/**
 * Settings and documentation of the shown study, without leaving it.
 * A native modal dialog: focus is contained, Escape closes, the page behind is
 * inert. Bottom sheet on small screens, side panel on desktop. Its body
 * scrolls internally; the pinned stage never does.
 */
export default function LabPanel({ open, onClose, study, title, settingsRef, labels }: LabPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      if (!prefersReducedMotion()) {
        const desktop = window.matchMedia("(min-width: 1024px)").matches;
        gsap.fromTo(
          dialog,
          desktop ? { xPercent: 100 } : { yPercent: 100 },
          { xPercent: 0, yPercent: 0, duration: 0.45, ease: "power3.out", clearProps: "transform" }
        );
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop (the dialog box itself, outside its content) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      data-lenis-prevent
      className="m-0 mt-auto w-full max-w-full max-h-[85dvh] p-0 rounded-t-2xl border border-neutral/15 bg-secondary text-neutral backdrop:bg-black/60 lg:mt-0 lg:ml-auto lg:h-[100dvh] lg:max-h-[100dvh] lg:w-[440px] lg:rounded-none"
    >
      <div className="flex flex-col max-h-[inherit] lg:h-full">
        <div className="shrink-0 px-5 pt-3 pb-4 border-b border-neutral/15">
          <span aria-hidden="true" className="lg:hidden block mx-auto mb-3 h-1 w-10 rounded-full bg-neutral/30" />
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 id={titleId} className="font-league font-bold leading-tight text-[1.5rem]">
                {title}
              </h3>
              <p className="font-space text-space-p-small text-neutral/60 truncate">{study.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 w-9 h-9 grid place-items-center rounded-full border border-neutral/30 hover:border-primary hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span aria-hidden="true">×</span>
              <span className="sr-only">{labels.close}</span>
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8">
          {/* The shown study portals its advanced controls here. */}
          <div ref={settingsRef} className="empty:hidden py-5 border-b border-neutral/15" />

          <details className="group/about border-b border-neutral/15" open>
            <summary className={summaryClass}>
              {labels.about}
              <span aria-hidden="true" className="text-neutral transition-transform group-open/about:rotate-45">+</span>
            </summary>
            <div className="pb-4 flex flex-col gap-3 font-space text-space-p-small text-neutral/85">
              <p className="text-space-p">{study.concept}</p>
              <p>
                <span className="block uppercase tracking-[0.15em] text-highlights">{labels.instructions}</span>
                {study.instructions}
              </p>
            </div>
          </details>
          <details className="group/notes border-b border-neutral/15">
            <summary className={summaryClass}>
              {labels.notes}
              <span aria-hidden="true" className="text-neutral transition-transform group-open/notes:rotate-45">+</span>
            </summary>
            <div className="pb-4 flex flex-col gap-3 font-space text-space-p-small text-neutral/80">
              <p className="text-neutral/65">
                <span className="sr-only">{labels.techniques}: </span>
                {study.techniques.join(" · ")}
              </p>
              <ul className="flex flex-col gap-2">
                {study.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            </div>
          </details>
          {study.sourceHref && (
            <a
              href={study.sourceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 font-space text-space-p-small border-b border-neutral/40 hover:border-primary transition-colors"
            >
              {labels.source} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
