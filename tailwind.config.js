/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Colores del diseño
      colors: {
        primary: "#E63946",
        secondary: "#191A23",
        background: "#D9D9D9",
        highlights: "#A8DADC",
        neutral: "#F1F1F1",
        error: "#FF0000",
      },
      // Fuentes
      fontFamily: {
        space: ["var(--font-space-grotesk)", "sans-serif"],
        league: ["var(--font-league-spartan)", "sans-serif"],
      },
      // Tamaños de fuente responsivos con clamp()
      fontSize: {
        // Space Grotesk - Headings y párrafos
        "space-h1": [
          "clamp(3.125rem, 11.36vw + 0.5rem, 7.5rem)",
          { lineHeight: "auto", fontWeight: "400" },
        ], // 50px - 120px
        "space-h2": [
          "clamp(1.75rem, 3.5vw, 2.5rem)",
          { lineHeight: "auto", fontWeight: "400" },
        ], // 28px - 40px
        "space-h3": [
          "clamp(1.375rem, 2.5vw, 1.875rem)",
          { lineHeight: "auto", fontWeight: "400" },
        ], // 22px - 30px
        "space-h4": ["24px", { lineHeight: "auto", fontWeight: "500" }],
        "space-p": ["18px", { lineHeight: "auto", fontWeight: "400" }],
        "space-p-small": ["14px", { lineHeight: "auto", fontWeight: "400" }],
        // League Spartan - Display headings
        "league-h1": [
          "clamp(3rem, 40vw, 25rem)",
          { lineHeight: "0.57", fontWeight: "900" },
        ], //122px, line-height: 70% letter spacing: -12%
        "league-big": [
          "clamp(3rem, 30vw, 25rem)",
          { lineHeight: "0.57", fontWeight: "900" },
        ],
        "league-h2": [
          "clamp(3.5rem, 10vw, 7.625rem)",
          { lineHeight: "0.57", fontWeight: "900" },
        ], // 56px - 122px, line-height: 70/122
        "league-h3": [
          "clamp(1.75rem, 4vw, 2.5rem)",
          { lineHeight: "1.05", fontWeight: "900" },
        ], // 28px - 40px, line-height: 42/40

        // Editorial roles (case studies). Family comes from font-league / font-space.
        "ed-display": ["clamp(3.5rem, 2rem + 6vw, 7rem)", { lineHeight: "0.92", letterSpacing: "-0.04em", fontWeight: "900" }], // 56px - 112px
        "ed-index": ["clamp(4.5rem, 2.5rem + 7vw, 9rem)", { lineHeight: "0.8", letterSpacing: "-0.05em", fontWeight: "900" }], // chapter number
        "ed-chapter": ["clamp(2rem, 1.2rem + 2.4vw, 3rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "700" }], // 32px - 48px
        "ed-demo": ["clamp(1.5rem, 1.1rem + 1.2vw, 1.875rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }], // 24px - 30px
        "ed-lead": ["clamp(1.125rem, 1rem + 0.5vw, 1.375rem)", { lineHeight: "1.4", fontWeight: "400" }], // 18px - 22px
        "ed-body": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "ed-body-sm": ["0.875rem", { lineHeight: "1.55", fontWeight: "400" }],
        "ed-control": ["0.875rem", { lineHeight: "1.25", fontWeight: "500" }],
        "ed-eyebrow": ["0.75rem", { lineHeight: "1.3", letterSpacing: "0.14em", fontWeight: "500" }], // use with uppercase
        "ed-caption": ["0.75rem", { lineHeight: "1.3", fontWeight: "400" }],
        "ed-code": ["clamp(0.75rem, 0.7rem + 0.1vw, 0.8125rem)", { lineHeight: "1.6", fontWeight: "400" }], // 12px - 13px

        // Hero title - fluido desde mobile pequeño hasta desktop grande
        "hero-title": [
          "clamp(1.5rem, 17.25vw - 31.2px, 18.75rem)",
          { lineHeight: "1", fontWeight: "400" },
        ], // 24px (320px viewport) - 300px (1920px viewport)
      },
      perspective: {
        500: "500px",
        1000: "1000px",
      },
    },
  },
  plugins: [
    function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          perspective: (value) => ({
            perspective: value,
          }),
        },
        { values: theme("perspective") }
      );
    },
  ],
};
