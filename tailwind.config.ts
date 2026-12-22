import type { Config } from "tailwindcss";

// Colours are CSS variables set from src/data/themes.ts, so one class set serves every theme.
const c = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        paper: c("paper"),
        surface: c("surface"),
        rule: c("rule"),
        fg: c("fg"),
        muted: c("muted"),
        accent: c("accent"),
        "on-accent": c("onAccent"),
      },
      boxShadow: {
        // Soft, layered, tinted shadows: never pure black.
        soft: "0 1px 2px rgb(var(--c-shadow) / 0.05), 0 10px 30px -14px rgb(var(--c-shadow) / 0.16)",
        lift: "0 2px 6px rgb(var(--c-shadow) / 0.06), 0 24px 60px -20px rgb(var(--c-shadow) / 0.28)",
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
export default config;
