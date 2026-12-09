"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DemoHeader } from "./ui";

/**
 * Chapter 01: design intent → agent skill → design tokens → component
 * library → production UI.
 *
 * A conceptual, independent reconstruction. The skill step is a fixed mapping
 * shown for explanation; nothing here calls or simulates an AI agent. The
 * tokens are CSS custom properties scoped to the "after" preview, so they
 * never touch the portfolio's theme.
 */

type TokenKey = "radius" | "accent" | "space";
interface Tokens {
  accent: string;
  on: string;
  radius: number;
  space: number;
}

const BASE: Tokens = { accent: "#E63946", on: "#F1F1F1", radius: 6, space: 12 };
const ACCENTS = [
  { value: "#E63946", on: "#F1F1F1" },
  { value: "#191A23", on: "#F1F1F1" },
  { value: "#A8DADC", on: "#191A23" },
  { value: "#F2A541", on: "#191A23" },
] as const;

/** What each predefined intent changes. */
const INTENTS: { token: TokenKey; css: string; delta: Partial<Tokens> }[] = [
  { token: "radius", css: "--mt-radius", delta: { radius: 18 } },
  { token: "accent", css: "--mt-accent", delta: { accent: "#F2A541", on: "#191A23" } },
  { token: "space", css: "--mt-space", delta: { space: 20 } },
];

const STEP_COUNT = 5;

const toVars = (t: Tokens): CSSProperties =>
  ({
    "--mt-accent": t.accent,
    "--mt-on-accent": t.on,
    "--mt-radius": `${t.radius}px`,
    "--mt-space": `${t.space}px`,
  }) as CSSProperties;

/** A small, original flight-search interface built only from the scoped tokens. */
function FlightCard({
  labels,
  highlight,
  interactive,
}: {
  labels: Record<string, string>;
  /** Token whose consumers are outlined while the component library step is shown. */
  highlight: TokenKey | null;
  interactive: boolean;
}) {
  const uid = useId();
  const [cabin, setCabin] = useState(0);
  const ring = (uses: TokenKey[]) =>
    highlight && uses.includes(highlight) ? "outline outline-2 outline-offset-2 outline-dashed outline-highlights" : "";
  const cabins = [labels.economy, labels.premium, labels.business];
  const field =
    "w-full bg-neutral/10 border border-neutral/25 font-space text-[0.8rem] text-neutral px-[var(--mt-space)] py-[calc(var(--mt-space)*0.6)] rounded-[var(--mt-radius)]";

  return (
    <div
      inert={!interactive}
      className="bg-neutral/[0.06] border border-neutral/15 text-neutral p-[calc(var(--mt-space)*1.2)] flex flex-col gap-[var(--mt-space)] rounded-[calc(var(--mt-radius)*1.4)]"
    >
      <p className="font-league font-black text-[1.15rem] leading-none">{labels.find}</p>

      <div className="grid grid-cols-2 gap-[calc(var(--mt-space)*0.6)]">
        {[
          { id: "from", label: labels.from, value: labels.fromValue },
          { id: "to", label: labels.to, value: labels.toValue },
        ].map((f) => (
          <div key={f.id} data-consumer className={`flex flex-col gap-1 ${ring(["radius", "space"])}`}>
            <label htmlFor={`${uid}-${f.id}`} className="font-space text-[0.65rem] uppercase tracking-[0.12em] text-neutral/60">
              {f.label}
            </label>
            <input id={`${uid}-${f.id}`} defaultValue={f.value} className={field} />
          </div>
        ))}
      </div>

      <div role="radiogroup" aria-label={labels.cabin} className="flex flex-wrap gap-[calc(var(--mt-space)*0.5)]">
        {cabins.map((c, i) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={cabin === i}
            data-consumer
            onClick={() => setCabin(i)}
            className={`font-space text-[0.7rem] px-[calc(var(--mt-space)*0.9)] py-[calc(var(--mt-space)*0.4)] rounded-[calc(var(--mt-radius)*2.5)] border transition-colors ${
              cabin === i
                ? "bg-[var(--mt-accent)] border-neutral/30 text-[var(--mt-on-accent)]"
                : "border-neutral/35 text-neutral"
            } ${ring(["radius", "accent", "space"])}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-[calc(var(--mt-space)*0.6)]">
        <button
          type="button"
          data-consumer
          className={`font-space text-[0.8rem] font-bold px-[calc(var(--mt-space)*1.4)] py-[calc(var(--mt-space)*0.7)] rounded-[var(--mt-radius)] bg-[var(--mt-accent)] text-[var(--mt-on-accent)] ring-1 ring-neutral/25 ${ring(["radius", "accent", "space"])}`}
        >
          {labels.search}
        </button>
        <button
          type="button"
          data-consumer
          className={`font-space text-[0.8rem] px-[calc(var(--mt-space)*1.4)] py-[calc(var(--mt-space)*0.7)] rounded-[var(--mt-radius)] border border-neutral/40 ${ring(["radius", "space"])}`}
        >
          {labels.flexible}
        </button>
      </div>

      <div
        data-consumer
        className={`flex items-center justify-between gap-3 border border-neutral/15 bg-neutral/[0.06] p-[var(--mt-space)] rounded-[var(--mt-radius)] ${ring(["radius", "space"])}`}
      >
        <span className="font-space text-[0.75rem]">{labels.result}</span>
        <span aria-hidden="true" className="h-2 w-10 rounded-full bg-[var(--mt-accent)]" />
      </div>
    </div>
  );
}

export default function DesignToCode() {
  const t = useTranslations("work.projects.multitravel.demos.designToCode");
  const steps = t.raw("steps") as { title: string; text: string }[];
  const intents = t.raw("intents") as { label: string; brief: string; maps: string }[];
  const swatchNames = t.raw("swatches") as string[];
  const preview = t.raw("preview") as Record<string, string>;
  const uid = useId();

  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState(0);
  const [manual, setManual] = useState<Partial<Tokens>>({});
  // Small screens show one preview at a time; from sm up they sit side by side.
  const [view, setView] = useState<"before" | "after">("after");

  const rootRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const firstRun = useRef(true);
  const stepsRef = useRef<HTMLOListElement>(null);
  const stepsMounted = useRef(false);

  // On small screens the steps scroll sideways: keep the current one in view.
  // Only the list scrolls; the page does not move.
  useEffect(() => {
    if (!stepsMounted.current) {
      stepsMounted.current = true;
      return;
    }
    const list = stepsRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current='step']")?.parentElement;
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    const left = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
    list.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [step]);

  const spec = INTENTS[intent];
  // The intent's change lands at the "Design tokens" step; manual controls always apply.
  const tokens: Tokens = { ...BASE, ...(step >= 2 ? spec.delta : {}), ...manual };
  const tokenKey = `${tokens.accent}|${tokens.radius}|${tokens.space}`;
  const changed = tokens.accent !== BASE.accent || tokens.radius !== BASE.radius || tokens.space !== BASE.space;

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      // The rail fills as the change travels down the workflow.
      gsap.to(railRef.current, { scaleX: step / (STEP_COUNT - 1), duration: reduce ? 0 : 0.5, ease: "power2.out" });
    },
    { scope: rootRef, dependencies: [step] }
  );

  useGSAP(
    () => {
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (prefersReducedMotion()) return;
      // The new token value reaches each consumer in turn.
      gsap.fromTo(
        afterRef.current?.querySelectorAll("[data-consumer]") ?? [],
        { scale: 0.97 },
        { scale: 1, duration: 0.55, stagger: 0.07, ease: "back.out(2.2)", clearProps: "transform" }
      );
    },
    { scope: rootRef, dependencies: [tokenKey] }
  );

  const pickIntent = (i: number) => {
    setIntent(i);
    setManual({});
    setStep(0);
  };
  const reset = () => {
    setManual({});
    setStep(0);
  };

  const valueLine = (css: string, value: string, active: boolean) => (
    <li className={`flex justify-between gap-3 ${active ? "text-highlights" : "text-neutral/70"}`}>
      <span>{css}</span>
      <span className="tabular-nums">{value}</span>
    </li>
  );

  const btn =
    "font-space text-ed-control border border-neutral/30 rounded-full whitespace-nowrap px-3 sm:px-4 py-2 min-h-[2.5rem] hover:border-highlights hover:text-highlights transition-colors disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-highlights";

  const panel = "rounded-xl border border-neutral/15 bg-neutral/[0.04]";
  const stepDetail = (i: number) => (
    <>
      {i === 0 && <p className="text-highlights">“{intents[intent].brief}”</p>}
      {i === 1 && (
        <>
          <p>
            <span className="text-neutral/60">{t("mapsTo")}: </span>
            <span className="text-highlights">{intents[intent].maps}</span>
          </p>
          <p className="text-neutral/60">{t("skillNote")}</p>
        </>
      )}
      {i === 2 && (
        <code className="font-mono text-ed-code bg-black/30 rounded px-2 py-1.5 block overflow-x-auto">
          {spec.css}: {spec.token === "radius" ? `${BASE.radius}px → ${spec.delta.radius}px` : spec.token === "accent" ? `${BASE.accent} → ${spec.delta.accent}` : `${BASE.space}px → ${spec.delta.space}px`};
        </code>
      )}
      {i === 3 && (
        <ul className="flex flex-wrap gap-1.5">
          {[preview.button, preview.input, preview.pill, preview.card].map((c) => (
            <li key={c} className="rounded-full border border-highlights/50 text-highlights px-2.5 py-0.5">
              {c}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const badge = "rounded-full px-2.5 py-0.5 font-space text-ed-caption";

  return (
    <div ref={rootRef} className="flex flex-col gap-6 md:gap-8">
      <DemoHeader eyebrowText={t("eyebrow")} title={t("title")} tone="dark" />

      {/* Change to explore, then the workflow as a horizontal sequence */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id={`${uid}-intent-label`} className="font-space text-ed-eyebrow uppercase text-neutral/60">
            {t("intentPrompt")}
          </p>
          <div role="radiogroup" aria-labelledby={`${uid}-intent-label`} className="flex flex-wrap gap-2">
          {intents.map((it, i) => (
            <label
              key={it.label}
              className={`cursor-pointer font-space text-ed-control rounded-full border px-4 py-2 min-h-[2.5rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-highlights ${
                intent === i ? "border-highlights text-highlights" : "border-neutral/30 text-neutral/75 hover:border-neutral/60"
              }`}
            >
              <input type="radio" name={`${uid}-intent`} checked={intent === i} onChange={() => pickIntent(i)} className="sr-only" />
              {it.label}
            </label>
          ))}
          </div>
        </div>

        <ol ref={stepsRef} aria-label={t("stepsLabel")} className="relative flex gap-2 lg:gap-6 overflow-x-auto lg:overflow-visible pb-1 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span aria-hidden="true" className="hidden lg:block absolute left-[10%] right-[10%] top-1/2 h-px bg-neutral/20" />
          <span
            ref={railRef}
            aria-hidden="true"
            className="hidden lg:block absolute left-[10%] right-[10%] top-1/2 h-px bg-primary origin-left"
            style={{ transform: "scaleX(0)" }}
          />
          {steps.map((s, i) => {
            const active = step === i;
            const done = i < step;
            return (
              <li key={s.title} className="relative lg:flex-1 lg:basis-0 shrink-0 snap-start">
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => setStep(i)}
                  className={`w-full flex items-center gap-3 rounded-full border px-4 py-2 min-h-[2.75rem] whitespace-nowrap font-space text-ed-control transition-colors focus-visible:outline-highlights ${
                    active
                      ? "bg-primary border-primary text-neutral"
                      : done
                        ? "bg-secondary border-highlights/60 text-neutral"
                        : "bg-secondary border-neutral/25 text-neutral/70 hover:border-neutral/50"
                  }`}
                >
                  <span className="tabular-nums opacity-80">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8">
        {/* Step explanation and token controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className={`${panel} p-5 flex flex-col gap-3`} aria-live="polite">
            <p className="font-space text-ed-eyebrow uppercase text-highlights">{steps[step].title}</p>
            <p className="font-space text-ed-lead font-medium">{steps[step].text}</p>
            <div className="font-space text-ed-body-sm flex flex-col gap-2">{stepDetail(step)}</div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" className={btn} onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              {t("back")}
            </button>
            <button type="button" className={btn} onClick={() => setStep((s) => Math.min(STEP_COUNT - 1, s + 1))} disabled={step === STEP_COUNT - 1}>
              {t("next")} <span aria-hidden="true">→</span>
            </button>
          </div>

          <fieldset className="flex flex-col gap-4 min-w-0">
            <legend className="font-space text-ed-eyebrow uppercase text-neutral/60 mb-3">{t("tokensLabel")}</legend>
            <div className="flex flex-col gap-2">
              <span className="font-space text-ed-control">{t("accent")}</span>
              <div role="radiogroup" aria-label={t("accent")} className="flex gap-3">
                {ACCENTS.map((a, i) => (
                  <label
                    key={a.value}
                    className={`h-9 w-9 rounded-full cursor-pointer border-2 transition-transform has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-highlights ${
                      tokens.accent === a.value ? "border-neutral scale-110" : "border-neutral/30"
                    }`}
                    style={{ backgroundColor: a.value }}
                  >
                    <input
                      type="radio"
                      name={`${uid}-accent`}
                      checked={tokens.accent === a.value}
                      onChange={() => setManual((m) => ({ ...m, accent: a.value, on: a.on }))}
                      className="sr-only"
                    />
                    <span className="sr-only">{swatchNames[i]}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="flex flex-col gap-1 font-space text-ed-control">
              <span className="flex justify-between">
                {t("radius")} <output className="tabular-nums text-neutral/75">{tokens.radius}px</output>
              </span>
              <input type="range" min={0} max={28} value={tokens.radius} onChange={(e) => setManual((m) => ({ ...m, radius: Number(e.target.value) }))} className="accent-primary" />
            </label>
            <label className="flex flex-col gap-1 font-space text-ed-control">
              <span className="flex justify-between">
                {t("spacing")} <output className="tabular-nums text-neutral/75">{tokens.space}px</output>
              </span>
              <input type="range" min={8} max={28} value={tokens.space} onChange={(e) => setManual((m) => ({ ...m, space: Number(e.target.value) }))} className="accent-primary" />
            </label>
          </fieldset>
        </div>

        {/* Result */}
        <div className="lg:col-span-8 flex flex-col gap-6 lg:border-l lg:border-neutral/15 lg:pl-10">
          <div role="group" aria-label={`${t("before")} / ${t("after")}`} className="sm:hidden flex gap-2">
            {(["before", "after"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex-1 font-space text-ed-control rounded-full border px-3 py-2 min-h-[2.5rem] transition-colors focus-visible:outline-highlights ${
                  view === v ? "border-highlights text-highlights" : "border-neutral/30 text-neutral/70"
                }`}
              >
                {t(v)}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className={`${view === "before" ? "flex" : "hidden"} sm:flex flex-col gap-3`}>
              <p className="hidden sm:flex items-center gap-3 h-6 font-space text-ed-eyebrow uppercase text-neutral/60">
                {t("before")}
                <span className={`${badge} normal-case tracking-normal bg-neutral/15 text-neutral/80`}>{t("baseline")}</span>
              </p>
              <div style={toVars(BASE)}>
                <FlightCard labels={preview} highlight={null} interactive={false} />
              </div>
            </div>
            <div className={`${view === "after" ? "flex" : "hidden"} sm:flex flex-col gap-3`}>
              <p className="hidden sm:flex items-center gap-3 h-6 font-space text-ed-eyebrow uppercase text-highlights">
                {t("after")}
                {changed && <span className={`${badge} normal-case tracking-normal bg-highlights/20 text-highlights`}>{t("modified")}</span>}
              </p>
              <div ref={afterRef} style={toVars(tokens)}>
                <FlightCard labels={preview} highlight={step === 3 ? spec.token : null} interactive />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-neutral/15 pt-5">
            <div className="flex flex-col gap-2 min-w-0 flex-1 basis-64 max-w-[26rem]">
              <p className="font-space text-ed-eyebrow uppercase text-neutral/60">{t("values")}</p>
              <ul className="font-mono text-ed-code bg-black/30 rounded-md p-3 flex flex-col gap-1">
                {valueLine("--mt-accent", tokens.accent, step === 2 && spec.token === "accent")}
                {valueLine("--mt-radius", `${tokens.radius}px`, step === 2 && spec.token === "radius")}
                {valueLine("--mt-space", `${tokens.space}px`, step === 2 && spec.token === "space")}
              </ul>
            </div>
            <button type="button" className={btn} onClick={reset} disabled={step === 0 && !changed}>
              <span aria-hidden="true">↺ </span>
              {t("reset")}
            </button>
          </div>
        </div>
      </div>

      <p className="font-space text-ed-body-sm text-neutral/60 max-w-[70ch]">{t("lead")}</p>
    </div>
  );
}
