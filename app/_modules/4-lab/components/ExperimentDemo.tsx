"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { FaFont, FaWaveSquare, FaBorderAll, FaCubes, FaHandPointer, FaCode } from "react-icons/fa";

// Demos load on the client only; the stage around them reserves the space.
const KineticTypography = dynamic(
  () => import("../experiments/kinetic-typography/KineticTypography"),
  { ssr: false }
);
const PathMotion = dynamic(() => import("../experiments/path-motion/PathMotion"), {
  ssr: false,
});
const SvgMorphing = dynamic(() => import("../experiments/svg-morphing/SvgMorphing"), {
  ssr: false,
});
const RadialGeometry = dynamic(() => import("../experiments/radial-geometry/RadialGeometry"), {
  ssr: false,
});

/**
 * The same chunks, loadable ahead of time: the Lab preloads a study on hover
 * or focus and while the shutter covers the stage, so a reveal is never empty.
 */
const loaders: Record<string, () => Promise<unknown>> = {
  "kinetic-typography": () => import("../experiments/kinetic-typography/KineticTypography"),
  "path-motion": () => import("../experiments/path-motion/PathMotion"),
  "radial-geometry": () => import("../experiments/radial-geometry/RadialGeometry"),
  "svg-morphing": () => import("../experiments/svg-morphing/SvgMorphing"),
};

export function preloadDemo(slug: string): Promise<unknown> {
  const load = loaders[slug];
  return load ? load().catch(() => undefined) : Promise.resolve();
}

interface DemoProps {
  /** False while the study is parked off stage: loops must not run. */
  active: boolean;
  /** Fill a fixed-height stage instead of sizing itself (pinned Lab). */
  fit: boolean;
  /** When set, advanced controls render here (Settings panel) instead of the stage. */
  settingsTarget: HTMLElement | null;
}

const kineticIcons = {
  type: FaFont,
  motion: FaWaveSquare,
  grid: FaBorderAll,
  systems: FaCubes,
  interaction: FaHandPointer,
  code: FaCode,
} as const;

function KineticTypographyDemo() {
  const t = useTranslations("lab.experiments.kineticTypography");
  const items = (Object.keys(kineticIcons) as (keyof typeof kineticIcons)[]).map((key) => ({
    key,
    label: t(`words.${key}`),
    Icon: kineticIcons[key],
  }));
  return <KineticTypography defaultWord={t("defaultWord")} items={items} />;
}

function PathMotionDemo() {
  const t = useTranslations("lab.experiments.pathMotion");
  return <PathMotion progressLabel={t("progress")} />;
}

function RadialGeometryDemo({ active, fit, settingsTarget }: DemoProps) {
  const t = useTranslations("lab.experiments.radialGeometry.controls");
  const tLabels = useTranslations("lab.labels");
  return (
    <RadialGeometry
      active={active}
      fit={fit}
      settingsTarget={settingsTarget}
      labels={{
        moreControls: tLabels("moreControls"),
        lessControls: tLabels("lessControls"),
        radius: t("radius"),
        count: t("count"),
        rotation: t("rotation"),
        duration: t("duration"),
        easing: t("easing"),
        guides: t("guides"),
        play: t("play"),
        pause: t("pause"),
        reset: t("reset"),
        model: t("model"),
        live: t("live"),
        controls: t("legend"),
        figure: (values) => t("figure", values),
      }}
    />
  );
}

function SvgMorphingDemo({ active, fit, settingsTarget }: DemoProps) {
  const t = useTranslations("lab.experiments.svgMorphing.controls");
  const tLabels = useTranslations("lab.labels");
  const shapes = { skull: t("shapes.skull"), alien: t("shapes.alien"), robot: t("shapes.robot") };
  return (
    <SvgMorphing
      active={active}
      fit={fit}
      settingsTarget={settingsTarget}
      labels={{
        moreControls: tLabels("moreControls"),
        lessControls: tLabels("lessControls"),
        mode: t("mode"),
        modes: { composite: t("modes.composite"), vector: t("modes.vector"), layers: t("modes.layers") },
        figure: { composite: t("figure.composite"), vector: t("figure.vector"), layers: t("figure.layers") },
        source: t("source"),
        target: t("target"),
        shapes,
        progress: t("progress"),
        duration: t("duration"),
        easing: t("easing"),
        guides: t("guides"),
        play: t("play"),
        pause: t("pause"),
        reset: t("reset"),
        legend: t("legend"),
      }}
    />
  );
}

// Kinetic Typography and Path & Motion run no loops; they only react to input.
const demos: Record<string, (props: DemoProps) => React.ReactNode> = {
  "kinetic-typography": KineticTypographyDemo,
  "path-motion": PathMotionDemo,
  "radial-geometry": RadialGeometryDemo,
  "svg-morphing": SvgMorphingDemo,
};

export default function ExperimentDemo({
  slug,
  active = true,
  fit = false,
  settingsTarget = null,
}: {
  slug: string;
  active?: boolean;
  fit?: boolean;
  settingsTarget?: HTMLElement | null;
}) {
  const Demo = demos[slug];
  return Demo ? <Demo active={active} fit={fit} settingsTarget={settingsTarget} /> : null;
}
