import type { Config } from "tailwindcss";

// Colours are CSS variables set from src/data/themes.ts.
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
        rule: "var(--rule)", // white at 8%: a 1px border that reads on any dark surface
        fg: c("fg"),
        muted: c("muted"),
        accent: c("accent"),
        "on-accent": c("onAccent"),
      },
      boxShadow: {
        // Dark depth: a faint inner top highlight instead of drop shadows.
        soft: "inset 0 1px 0 rgb(255 255 255 / 0.04)",
        // Floating layers (dialog, chat) also need separation from the page.
        lift: "inset 0 1px 0 rgb(255 255 255 / 0.06), 0 24px 60px -24px rgb(0 0 0 / 0.8)",
        // Glow is reserved for accent moments: the primary button hover and the [1] mark.
        glow: "0 0 28px -6px rgb(var(--c-accent) / 0.6)",
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
export default config;
