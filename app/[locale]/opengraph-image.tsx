import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typographic Open Graph card in the portfolio palette. */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#191A23",
          color: "#F1F1F1",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#D9D9D9" }}>
          <span>{site.location}</span>
          <span style={{ color: "#E63946" }}>{site.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 150, fontWeight: 900, lineHeight: 0.9, letterSpacing: -6 }}>
            {site.name}
          </span>
          <span style={{ fontSize: 34, marginTop: 36, maxWidth: 900, color: "#D9D9D9" }}>
            {t("ogTagline")}
          </span>
        </div>
        <div style={{ display: "flex", height: 16, width: 220, background: "#E63946" }} />
      </div>
    ),
    size
  );
}
