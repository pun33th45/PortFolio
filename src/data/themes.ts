// Colour themes. Every colour on the site, the OG image, the favicon and theme-color come from here.
// Contrast is verified by `node scripts/check-contrast.mjs` (WCAG AA); re-run it after any change.
// TODO(puneeth): pick one theme; then delete the other two and the dev toggle (DevToggle.tsx).

export interface Theme {
  name: string;
  paper: string; // page background
  surface: string; // cards
  rule: string; // 1px borders
  fg: string; // text
  muted: string; // secondary text
  accent: string; // the one accent: links, nodes, primary button
  onAccent: string; // text on the accent
  shadow: string; // tint for soft shadows
  aura: [string, string, string]; // pastel blobs behind the hero
}

export const themes = {
  paper: {
    name: "Paper & Cobalt",
    paper: "#FAF7F2",
    surface: "#F3ECE1",
    rule: "#E2D8C8",
    fg: "#1C1B1A",
    muted: "#5C564E",
    accent: "#2A52D9",
    onAccent: "#FAF7F2",
    shadow: "#4A3B26",
    aura: ["#CDD9FF", "#FFE2C8", "#EADFF7"],
  },
  blush: {
    name: "Blush & Plum",
    paper: "#FFF8F5",
    surface: "#FCEDE8",
    rule: "#EFD9D1",
    fg: "#2D1A2A",
    muted: "#665060",
    accent: "#B42F50",
    onAccent: "#FFF8F5",
    shadow: "#4A2238",
    aura: ["#FFD3DD", "#FFE3CC", "#EBD7F5"],
  },
  mint: {
    name: "Mint & Ink",
    paper: "#F5FAF7",
    surface: "#E9F3ED",
    rule: "#D3E4D9",
    fg: "#14231C",
    muted: "#4C6056",
    accent: "#0F766E",
    onAccent: "#F5FAF7",
    shadow: "#1E3A2C",
    aura: ["#C9F0DD", "#D4ECF8", "#EEF3C8"],
  },
} satisfies Record<string, Theme>;

export type ThemeId = keyof typeof themes;
export const ACTIVE_THEME: ThemeId = "paper";
export const activeTheme: Theme = themes[ACTIVE_THEME];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

/** CSS variables for every theme; the active one also applies at :root. Rendered once in the layout. */
export function themeCss(): string {
  const vars = (t: Theme) =>
    (["paper", "surface", "rule", "fg", "muted", "accent", "onAccent", "shadow"] as const)
      .map((k) => `--c-${k}:${rgb(t[k])};`)
      .concat(t.aura.map((c, i) => `--c-aura-${i + 1}:${c};`))
      .join("");
  return [
    `:root{${vars(activeTheme)}}`,
    ...Object.entries(themes).map(([id, t]) => `[data-theme="${id}"]{${vars(t)}}`),
  ].join("\n");
}
