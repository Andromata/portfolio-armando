"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DemoHeader, codeBlock, pill } from "./ui";

/**
 * Chapter 03: from interaction to insight.
 *
 * A declarative map of an event architecture: sources → event service →
 * tag management → destinations. Each scenario declares its origin, event
 * name, type, the edges it travels (in stages) and the name each destination
 * receives. Activation and animation are derived from that data, not from the
 * visual composition. Nothing leaves the page.
 */

type NodeKey = "web" | "backend" | "events" | "sgtm" | "ga4" | "ads" | "capi" | "internal";
type EventKey = "search" | "booking" | "lead";
type Column = "sources" | "processing" | "routing" | "destinations";
type Layout = "wide" | "tall";
type Box = { cx: number; cy: number; w: number };

/** Which nodes carry a secondary label, and how the edges connect them. */
const SUB: Partial<Record<NodeKey, true>> = { sgtm: true, capi: true };
const EDGES: Record<string, { from: NodeKey; to: NodeKey; dashed?: boolean }> = {
  "web-events": { from: "web", to: "events" },
  "backend-events": { from: "backend", to: "events" },
  "events-sgtm": { from: "events", to: "sgtm" },
  "events-internal": { from: "events", to: "internal" },
  "sgtm-ga4": { from: "sgtm", to: "ga4" },
  "sgtm-capi": { from: "sgtm", to: "capi" },
  "ga4-ads": { from: "ga4", to: "ads", dashed: true },
};

/** Curved connector from the right edge of one node to the left edge of the next. */
const curve = (nodes: Record<NodeKey, Box>, from: NodeKey, to: NodeKey) => {
  const a = nodes[from];
  const b = nodes[to];
  const x1 = a.cx + a.w / 2;
  const x2 = b.cx - b.w / 2;
  const k = (x2 - x1) * 0.5;
  return `M${x1} ${a.cy} C${x1 + k} ${a.cy} ${x2 - k} ${b.cy} ${x2} ${b.cy}`;
};

const WIDE_NODES: Record<NodeKey, Box> = {
  web: { cx: 70, cy: 120, w: 100 },
  backend: { cx: 70, cy: 320, w: 100 },
  events: { cx: 235, cy: 220, w: 110 },
  sgtm: { cx: 410, cy: 220, w: 100 },
  ga4: { cx: 660, cy: 100, w: 170 },
  ads: { cx: 660, cy: 200, w: 170 },
  capi: { cx: 660, cy: 300, w: 170 },
  internal: { cx: 660, cy: 390, w: 170 },
};
const TALL_NODES: Record<NodeKey, Box> = {
  web: { cx: 90, cy: 32, w: 150 },
  backend: { cx: 270, cy: 32, w: 150 },
  events: { cx: 180, cy: 134, w: 190 },
  sgtm: { cx: 180, cy: 252, w: 190 },
  ga4: { cx: 100, cy: 372, w: 100 },
  capi: { cx: 262, cy: 372, w: 128 },
  ads: { cx: 100, cy: 450, w: 100 },
  internal: { cx: 262, cy: 450, w: 128 },
};
/** Edges that share one drawn connector on a layout (none at the moment). */
const TALL_CONNECTOR: Record<string, string> = {};
const connectorOf = (layout: Layout, id: string) => (layout === "tall" ? (TALL_CONNECTOR[id] ?? id) : id);

/**
 * Two compositions of the same architecture. "wide" reads left to right in
 * four columns; "tall" (mobile) reads top to bottom. Both are derived from
 * the same nodes, edges and scenarios.
 */
const LAYOUTS: Record<Layout, { w: number; h: number; nodeH: number; nodes: Record<NodeKey, Box>; edges: Record<string, string> }> = {
  wide: {
    w: 800,
    h: 440,
    nodeH: 48,
    nodes: WIDE_NODES,
    edges: {
      ...Object.fromEntries(
        Object.entries(EDGES)
          .filter(([id]) => id !== "events-internal" && id !== "ga4-ads")
          .map(([id, e]) => [id, curve(WIDE_NODES, e.from, e.to)])
      ),
      // Passes below the server container to reach the internal consumers.
      "events-internal": "M290 220 C330 220 310 390 400 390 L575 390",
      "ga4-ads": "M660 124 L660 176",
    },
  },
  tall: {
    w: 360,
    h: 510,
    nodeH: 56,
    nodes: TALL_NODES,
    edges: {
      "web-events": "M90 60 C90 84 180 82 180 106",
      "backend-events": "M270 60 C270 84 180 82 180 106",
      "events-sgtm": "M180 162 L180 224",
      "events-internal": "M275 134 C352 134 352 200 352 270 L352 424 C352 442 340 450 326 450",
      "sgtm-ga4": "M180 280 C180 308 100 306 100 344",
      "sgtm-capi": "M180 280 C180 308 262 306 262 344",
      "ga4-ads": "M100 400 L100 422",
    },
  },
};
const COLUMNS: { key: Column; cx: number }[] = [
  { key: "sources", cx: 70 },
  { key: "processing", cx: 235 },
  { key: "routing", cx: 410 },
  { key: "destinations", cx: 660 },
];
const NODE_KEYS = Object.keys(WIDE_NODES) as NodeKey[];

interface Scenario {
  origin: NodeKey;
  /** Name of the event where it is born. */
  name: string;
  /** Stages run in order; edges within a stage run together. */
  stages: string[][];
  /** Name each destination receives (event mapping). */
  mapping: Partial<Record<NodeKey, string>>;
  payload: string;
}

/** Illustrative scenarios; names and routes are editable data. */
const SCENARIOS: Record<EventKey, Scenario> = {
  search: {
    origin: "web",
    name: "search_flights",
    stages: [["web-events"], ["events-sgtm"], ["sgtm-ga4"]],
    mapping: { ga4: "search_flights" },
    payload: `{
  "event": "search_flights",
  "origin": "BUE",
  "destination": "MAD",
  "trip_type": "round_trip"
}`,
  },
  booking: {
    origin: "backend",
    name: "booking_confirmed",
    stages: [["backend-events"], ["events-sgtm", "events-internal"], ["sgtm-ga4", "sgtm-capi"], ["ga4-ads"]],
    mapping: { ga4: "purchase", ads: "purchase", capi: "Purchase", internal: "booking_confirmed" },
    payload: `{
  "event": "booking_confirmed",
  "transaction_id": "<order-id>",
  "currency": "USD",
  "value": "<amount>"
}`,
  },
  lead: {
    origin: "web",
    name: "generate_lead",
    stages: [["web-events"], ["events-sgtm"], ["sgtm-ga4", "sgtm-capi"]],
    mapping: { ga4: "generate_lead", capi: "Contact" },
    payload: `{
  "event": "generate_lead",
  "method": "whatsapp",
  "cta_location": "<placement>"
}`,
  },
};
const EVENT_KEYS = Object.keys(SCENARIOS) as EventKey[];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function MeasurableProduct() {
  const t = useTranslations("work.projects.multitravel.demos.analytics");
  const tf = useTranslations("work.projects.multitravel.demos.analytics.fundamentals");
  const items = tf.raw("items") as { title: string; text: string }[];
  const tabs = tf.raw("read.tabs") as string[];
  const principles = t.raw("principles.items") as { title: string; text: string }[];
  const answers = tf.raw("read.answers") as string[];

  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [event, setEvent] = useState<EventKey>("search");
  const [lit, setLit] = useState<Set<NodeKey>>(() => new Set(["web"]));
  const [litEdges, setLitEdges] = useState<Set<string>>(() => new Set(SCENARIOS.search.stages.flat()));
  const [view, setView] = useState(0);

  const { contextSafe } = useGSAP({ scope: rootRef });

  // contextSafe only wraps the handler; refs are read when it runs, not during render.
  // eslint-disable-next-line react-hooks/refs
  const trigger = contextSafe((key: EventKey) => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();
    const sc = SCENARIOS[key];
    const allEdges = sc.stages.flat();
    const everyNode = new Set<NodeKey>([sc.origin, ...allEdges.map((id) => EDGES[id].to)]);
    setEvent(key);

    const layout: Layout = window.matchMedia("(min-width: 1024px)").matches ? "wide" : "tall";
    const diagram = root.querySelector<HTMLElement>(`[data-layout="${layout}"]`) ?? root;
    const dots = gsap.utils.toArray<SVGCircleElement>("[data-dot]", diagram);
    gsap.set(dots, { autoAlpha: 0 });

    if (prefersReducedMotion()) {
      setLit(everyNode);
      setLitEdges(new Set(allEdges));
      return;
    }
    setLit(new Set([sc.origin]));
    setLitEdges(new Set());
    const tl = gsap.timeline();
    sc.stages.forEach((stage) => {
      tl.call(() => setLitEdges((prev) => new Set([...prev, ...stage])), undefined, ">");
      // Edges that share a drawn connector (mobile) travel together as one signal.
      const groups = new Map<string, string[]>();
      stage.forEach((id) => {
        const key = connectorOf(layout, id);
        groups.set(key, [...(groups.get(key) ?? []), id]);
      });
      [...groups.entries()].forEach(([key, ids], n) => {
        const path = diagram.querySelector<SVGPathElement>(`[data-edge="${key}"]`);
        const arrive = () => setLit((prev) => new Set([...prev, ...ids.map((id) => EDGES[id].to)]));
        if (!path) {
          tl.call(arrive, undefined, n === 0 ? ">0.4" : "<");
          return;
        }
        tl.set(dots[n], { autoAlpha: 1 }, n === 0 ? ">0.05" : "<")
          .to(dots[n], { duration: 0.8, ease: "power1.inOut", motionPath: { path, align: path, alignOrigin: [0.5, 0.5] } }, "<")
          .call(arrive, undefined, ">")
          .set(dots[n], { autoAlpha: 0 }, ">");
      });
    });
    tlRef.current = tl;
  });

  const sc = SCENARIOS[event];
  const routeText = [
    t(`nodes.${sc.origin}`),
    ...sc.stages.map((stage) => [...new Set(stage.map((id) => t(`nodes.${EDGES[id].to}`)))].join(", ")),
  ].join(" → ");
  const mappingRows = [[sc.origin, sc.name] as const, ...(Object.entries(sc.mapping) as [NodeKey, string][])];
  const chipFor = (k: NodeKey) => (k === sc.origin ? sc.name : sc.mapping[k]);
  const nodeLabel = (k: NodeKey) => (
    <>
      <span className="block leading-tight">{t(`nodes.${k}`)}</span>
      {SUB[k] && <span className="block text-ed-caption opacity-70 max-[359px]:hidden">{t(`sub.${k}`)}</span>}
    </>
  );

  return (
    <div ref={rootRef} className="flex flex-col gap-8 md:gap-10">
      <DemoHeader eyebrowText={t("eyebrow")} title={t("title")} tone="light" />

      <div className="flex flex-col gap-5">
        <div role="group" aria-label={t("trigger")} className="flex flex-col md:flex-row md:flex-wrap gap-2">
          {EVENT_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={event === key}
              onClick={() => trigger(key)}
              className={`text-left w-full md:w-auto ${pill} focus-visible:outline-primary ${
                event === key ? "border-primary bg-primary text-neutral" : "border-secondary/40 hover:border-secondary"
              }`}
            >
              <span aria-hidden="true">▶ </span>
              {t(`events.${key}.label`)}
              <span className="opacity-70"> · {t(`events.${key}.kind`)}</span>
            </button>
          ))}
        </div>

        {(["wide", "tall"] as Layout[]).map((layout) => {
          const L = LAYOUTS[layout];
          const tall = layout === "tall";
          return (
            <div key={layout} data-layout={layout} className={`relative ${tall ? "lg:hidden mx-auto w-full max-w-[26rem]" : "hidden lg:block"}`}>
              <svg viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true" className="relative z-[1] w-full h-auto">
                {Object.keys(L.edges).map((id) => {
                  const on = [...litEdges].some((e) => connectorOf(layout, e) === id);
                  return (
                    <path
                      key={id}
                      data-edge={id}
                      d={L.edges[id]}
                      fill="none"
                      className={on ? "stroke-primary" : "stroke-secondary/20"}
                      strokeWidth={on ? 2.5 : 1.5}
                      strokeDasharray={id === "ga4-ads" ? "5 5" : undefined}
                      strokeLinecap="round"
                    />
                  );
                })}
                {[0, 1, 2].map((i) => (
                  <circle key={i} data-dot r={tall ? 5 : 6} className="fill-secondary" style={{ opacity: 0 }} />
                ))}
              </svg>
              {tall && (
                <div
                  aria-hidden="true"
                  style={{ left: pct(4, L.w), top: pct(190, L.h), width: pct(336, L.w), height: pct(304, L.h) }}
                  className="absolute z-0 rounded-2xl border border-secondary/20 bg-neutral/40"
                >
                  <p className="pt-2 text-center font-space text-ed-eyebrow uppercase text-secondary/60">{t("columns.destinations")}</p>
                </div>
              )}
              {!tall &&
                COLUMNS.map((c) => (
                  <p
                    key={c.key}
                    aria-hidden="true"
                    style={{ left: pct(c.cx, L.w) }}
                    className="absolute top-0 -translate-x-1/2 font-space text-ed-eyebrow uppercase text-secondary/50"
                  >
                    {t(`columns.${c.key}`)}
                  </p>
                ))}
              <p
                aria-hidden="true"
                style={{ left: pct(tall ? 110 : 672, L.w), top: pct(tall ? 411 : 150, L.h) }}
                className={`absolute -translate-y-1/2 font-space text-ed-caption text-secondary/60 ${tall ? "whitespace-nowrap" : "max-w-[10ch]"}`}
              >
                {t("conversionImport")}
              </p>

              <ul className="absolute inset-0 z-[2]">
                {NODE_KEYS.map((k) => {
                  const n = L.nodes[k];
                  const chip = lit.has(k) && !(tall && !(k === "web" || k === "backend")) ? chipFor(k) : undefined;
                  return (
                    <li
                      key={k}
                      style={{ left: pct(n.cx, L.w), top: pct(n.cy, L.h), width: pct(n.w, L.w), height: pct(L.nodeH, L.h) }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <span
                        className={`flex h-full flex-col items-center justify-center rounded-lg border-2 px-1 lg:px-3 py-0.5 lg:py-1 font-space ${
                          tall ? "text-ed-caption font-medium" : "text-ed-control"
                        } text-center transition-colors duration-300 ${
                          lit.has(k) ? "bg-primary border-primary text-neutral" : "bg-background border-secondary/30 text-secondary/70"
                        }`}
                      >
                        {nodeLabel(k)}
                      </span>
                      {chip && (
                        <span
                          aria-hidden="true"
                          className={`absolute ${tall && k === "ads" ? "left-full ml-1.5 top-1/2 -translate-y-1/2" : `-bottom-2.5 ${tall ? "left-1/2 -translate-x-1/2" : "right-3"}`} rounded-full bg-secondary px-2 py-0.5 font-mono text-ed-caption leading-none text-neutral whitespace-nowrap`}
                        >
                          {chip}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-2" aria-live="polite">
            <p className="font-space text-ed-body-sm">
              <span className="font-medium text-primary">{t("routeLabel")}: </span>
              {routeText}
            </p>
            <p className="font-space text-ed-body-sm">{t(`events.${event}.explain`)}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-space text-ed-eyebrow uppercase text-primary">{t("mappingLabel")}</p>
            <table className="w-full max-w-[28rem] font-space text-ed-body-sm border-collapse">
              <tbody>
                {mappingRows.map(([k, name], i) => (
                  <tr key={k} className="border-t border-secondary/15">
                    <th scope="row" className="py-1.5 pr-4 text-left font-normal text-secondary/75">
                      {i === 0 ? t("originLabel") : t(`nodes.${k}`)}
                    </th>
                    <td className="py-1.5 font-mono text-ed-code">{name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-secondary/15 pt-4">
            <p className="font-space text-ed-eyebrow uppercase text-primary">{t("principles.title")}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {principles.map((p) => (
                <li key={p.title} className="flex flex-col gap-0.5">
                  <span className="font-space text-ed-body-sm font-medium">{p.title}</span>
                  <span className="font-space text-ed-body-sm text-secondary/75">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <p className="font-space text-ed-eyebrow uppercase text-primary">{t("payloadLabel")}</p>
          <pre className={`${codeBlock} bg-secondary text-neutral`}>
            <code>{sc.payload}</code>
          </pre>
          <p className="font-space text-ed-body-sm text-secondary/55">{t("notice")}</p>
        </div>
      </div>

      {/* Fundamentals */}
      <section aria-labelledby="mt-fund" className="flex flex-col gap-4 border-t border-secondary/20 pt-6">
        <h4 id="mt-fund" className="font-league text-ed-lead font-bold">{tf("title")}</h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {items.map((it) => (
            <li key={it.title} className="flex flex-col gap-1 border-t border-secondary/15 pt-3">
              <p className="font-space text-ed-body font-medium">{it.title}</p>
              <p className="font-space text-ed-body-sm text-secondary/75">{it.text}</p>
              <p className="font-space text-ed-eyebrow uppercase text-primary">{tf("work")}</p>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-col gap-3 rounded-lg border border-secondary/25 p-4 md:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="font-space text-ed-body font-medium">{tf("read.title")}</h5>
            <span className="font-space text-ed-eyebrow uppercase text-secondary/60">{tf("concept")}</span>
          </div>
          <p className="font-space text-ed-body-sm text-secondary/75">{tf("read.text")}</p>
          <div role="radiogroup" aria-label={tf("read.title")} className="flex flex-wrap gap-2">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                type="button"
                role="radio"
                aria-checked={view === i}
                onClick={() => setView(i)}
                className={`${pill} focus-visible:outline-primary ${
                  view === i ? "border-secondary bg-secondary text-neutral" : "border-secondary/30"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="min-h-[5.5rem]">
            {view === 0 && (
              <div className="inline-flex flex-col gap-1 bg-neutral rounded-lg p-4 shadow-sm">
                <span className="font-league font-bold text-ed-lead">Buenos Aires → Madrid</span>
                <span className="font-space text-ed-body-sm">{tf("read.people")}</span>
              </div>
            )}
            {view === 1 && (
              <pre className={`${codeBlock} bg-secondary text-neutral`}>
                <code>{`<article>
  <h2>Buenos Aires → Madrid</h2>
  <p>${tf("read.people")}</p>
</article>`}</code>
              </pre>
            )}
            {view === 2 && (
              <ul className={`${codeBlock} bg-secondary text-neutral`}>
                {answers.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
