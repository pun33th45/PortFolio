// WCAG 2.x contrast check for every theme in src/data/themes.ts, including the
// alpha-blended text colours the components use (text-fg/90, text-fg/85) and text over the hero aura.
// Usage: node scripts/check-contrast.mjs   (exits 1 if any pair is below AA)
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/data/themes.ts", import.meta.url), "utf8");
const block = src.slice(src.indexOf("export const themes"), src.indexOf("} satisfies"));
const themes = {};
for (const [, id, body] of block.matchAll(/(\w+): \{([^}]+)\}/g)) {
  const t = {};
  for (const [, k, v] of body.matchAll(/(\w+): "(#[0-9A-Fa-f]{6})"/g)) t[k] = v;
  t.name = body.match(/name: "([^"]+)"/)[1];
  t.aura = [...body.matchAll(/"(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1]).slice(-3);
  themes[id] = t;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const mix = (a, b, alpha) => toHex(hex(a).map((v, i) => v * alpha + hex(b)[i] * (1 - alpha))); // a over b
const lum = (h) => {
  const [r, g, b] = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const AURA_ALPHA = 0.7; // must match the strongest aura blob opacity in globals.css
let failed = 0;
for (const [id, t] of Object.entries(themes)) {
  // Worst case behind hero text: the darkest aura blob at full strength over the paper.
  const auraWorst = t.aura.map((c) => mix(c, t.paper, AURA_ALPHA)).sort((a, b) => lum(a) - lum(b))[0];
  const backgrounds = { paper: t.paper, surface: t.surface, aura: auraWorst };
  const pairs = [];
  for (const [bgName, bg] of Object.entries(backgrounds)) {
    pairs.push([`fg on ${bgName}`, t.fg, bg]);
    pairs.push([`fg/90 on ${bgName}`, mix(t.fg, bg, 0.9), bg]);
    pairs.push([`fg/85 on ${bgName}`, mix(t.fg, bg, 0.85), bg]);
    pairs.push([`muted on ${bgName}`, t.muted, bg]);
    pairs.push([`accent on ${bgName}`, t.accent, bg]);
  }
  pairs.push(["onAccent on accent (button)", t.onAccent, t.accent]);
  pairs.push(["onAccent on fg (button hover)", t.onAccent, t.fg]);
  pairs.push(["muted on paper inside chat (bubble)", t.muted, t.paper]);

  console.log(`\n${t.name} (${id})`);
  for (const [label, fg, bg] of pairs) {
    const r = ratio(fg, bg);
    const ok = r >= 4.5;
    if (!ok) failed++;
    console.log(`  ${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  ${label}  (${fg} on ${bg})`);
  }
}
console.log(failed ? `\n${failed} pair(s) below AA 4.5:1` : "\nAll pairs pass WCAG AA (4.5:1)");
process.exitCode = failed ? 1 : 0;
