import type { ReactNode } from "react";

/**
 * Shared styling for the three Multitravel demonstrations. Typography roles
 * come from the `ed-*` font sizes in tailwind.config; colours from the theme.
 * The reconstructed product UI inside the token playground does not use these.
 */

export const eyebrow = "font-space text-ed-eyebrow uppercase";
export const note = "font-space text-ed-body-sm max-w-[70ch]";
export const codeBlock = "overflow-x-auto rounded-md p-4 font-mono text-ed-code";
/** Pill / segmented control. Active and inactive states are added by the caller. */
export const pill = "font-space text-ed-control rounded-full border px-4 py-2 min-h-[2.5rem] transition-colors";

/** Eyebrow + demonstration title, identical across chapters. */
export function DemoHeader({ eyebrowText, title, tone }: { eyebrowText: ReactNode; title: ReactNode; tone: "light" | "dark" }) {
  return (
    <header className="flex flex-col gap-2">
      <p className={`${eyebrow} ${tone === "dark" ? "text-highlights" : "text-primary"}`}>{eyebrowText}</p>
      <h3 className="font-league text-ed-demo">{title}</h3>
    </header>
  );
}
