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

const demos: Record<string, () => React.ReactNode> = {
  "kinetic-typography": KineticTypographyDemo,
  "path-motion": PathMotionDemo,
};

export default function ExperimentDemo({ slug }: { slug: string }) {
  const Demo = demos[slug];
  return Demo ? <Demo /> : null;
}
