// WCAG 2.x contrast check for the theme in src/data/themes.ts, including the alpha-blended text colours
// the components use (text-fg/90, text-fg/85, intro fragments) and text over the hero aura.
// Usage: node scripts/check-contrast.mjs   (exits 1 if any pair is below AA)
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/data/themes.ts", import.meta.url), "utf8");
const t = Object.fromEntries([...src.matchAll(/(\w+): "(#[0-9A-Fa-f]{6})"/g)].map((m) => [m[1], m[2]]));
const auraAlpha = Number(src.match(/auraAlpha: ([\d.]+)/)[1]);

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const mix = (a, b, alpha) => toHex(hex(a).map((v, i) => v * alpha + hex(b)[i] * (1 - alpha))); // a over b
const lum = (h) => {
  const [r, g, b] = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// Backgrounds text sits on: the page, cards, the brightest point of the cyan aura, and translucent panels.
const backgrounds = {
  paper: t.paper,
  surface: t.surface,
  "aura peak": mix(t.accent, t.paper, auraAlpha),
  "surface/80 on paper": mix(t.surface, t.paper, 0.8),
};
const pairs = [];
for (const [name, bg] of Object.entries(backgrounds)) {
  pairs.push([`fg on ${name}`, t.fg, bg]);
  pairs.push([`fg/90 on ${name}`, mix(t.fg, bg, 0.9), bg]);
  pairs.push([`fg/85 on ${name}`, mix(t.fg, bg, 0.85), bg]);
  pairs.push([`muted on ${name}`, t.muted, bg]);
  pairs.push([`accent on ${name}`, t.accent, bg]);
}
pairs.push(["muted on surface/80 (intro fragments)", t.muted, backgrounds["surface/80 on paper"]]);
pairs.push(["onAccent on accent (button)", t.onAccent, t.accent]);

let failed = 0;
for (const [label, fg, bg] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= 4.5;
  if (!ok) failed++;
  console.log(`  ${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  ${label}  (${fg} on ${bg})`);
}
console.log(failed ? `\n${failed} pair(s) below AA 4.5:1` : `\nAll ${pairs.length} pairs pass WCAG AA (4.5:1)`);
process.exitCode = failed ? 1 : 0;
