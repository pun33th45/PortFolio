import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0B0F14",
        surface: "#121821",
        rule: "#1E2733",
        fg: "#E7ECF2",
        muted: "#8B98A7",
        accent: "#22D3EE",
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
export default config;
