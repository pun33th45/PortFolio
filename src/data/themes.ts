// The site's one colour theme (dark). The OG image, favicon colours, manifest and theme-color read it too.
// Contrast is verified by `node scripts/check-contrast.mjs` (WCAG AA); re-run it after any change.

export const theme = {
  paper: "#0A0A0B", // page background (near-black, never #000)
  surface: "#111113", // cards
  fg: "#EDEDEF", // text (never pure white)
  muted: "#9B9BA4", // secondary text
  accent: "#22D3EE", // the one accent: links, nodes, primary button, citation mark
  onAccent: "#0A0A0B", // text on the accent
  ruleAlpha: 0.08, // 1px borders are white at this opacity
  auraAlpha: 0.1, // strongest opacity of the cyan aura behind the hero
} as const;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

/** CSS variables for the theme, rendered once in the root layout. */
export function themeCss(): string {
  const { paper, surface, fg, muted, accent, onAccent } = theme;
  const vars = { paper, surface, fg, muted, accent, onAccent };
  return `:root{${Object.entries(vars).map(([k, v]) => `--c-${k}:${rgb(v)};`).join("")}--c-rule:255 255 255;--rule:rgb(255 255 255 / ${theme.ruleAlpha});}`;
}
