"use client";
// The first-visit intro: an overlay on top of the real (already rendered) hero.
// Letters fly from their sources into a centred name, then the name morphs onto the real <h1>
// (same position and computed font), so the handoff has no cut. Everything is Web Animations API
// on transform/opacity; the only WebGL is the Galaxy backdrop, lazy-loaded with this file.
// TODO(puneeth): pick "retrieved" or "network"; then delete the other stage and DevToggle.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/site";
import { H, W, layout } from "../StaticNetwork";

// Galaxy.jsx is untyped; its props are all optional.
const Galaxy = dynamic(() => import("./Galaxy"), { ssr: false }) as React.ComponentType<Record<string, unknown>>;

export type IntroVariant = "retrieved" | "network";

const LETTERS = [...profile.name];
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";

// ── "Retrieved into being": fragments of real project facts. `letter` is the index in the name
// that the fragment's character at `at` becomes; fragments without one are decoys (desktop only).
type Fragment = { text: string; at?: number; letter?: number; x: number; y: number };
const FRAGMENTS: Fragment[] = [
  { text: "PostgreSQL", at: 0, letter: 0, x: 5, y: 12 },
  { text: "LegalBERT", at: 1, letter: 3, x: 38, y: 9 },
  { text: "n8n", at: 0, letter: 2, x: 72, y: 13 },
  { text: "RAG", at: 0, letter: 8, x: 14, y: 26 },
  { text: "voice agent", at: 6, letter: 9, x: 50, y: 24 },
  { text: "127 tests", at: 4, letter: 5, x: 6, y: 73 },
  { text: "ChromaDB", at: 1, letter: 6, x: 40, y: 71 },
  { text: "Rank Fusion", at: 6, letter: 1, x: 68, y: 77 },
  { text: "evidence gate", at: 0, letter: 4, x: 16, y: 86 },
  { text: "Java 17", at: 0, letter: 10, x: 56, y: 88 },
  { text: "Recall@10 0.643", x: 80, y: 31 },
  { text: "YOLOv8n", x: 85, y: 86 },
  { text: "BM25", x: 28, y: 16 },
  { text: "Groq", x: 30, y: 64 },
];

// ── "Network to name": the output layer has one node per letter of the name.
const OUT = LETTERS.map((c, i) => (c === " " ? -1 : i)).filter((i) => i >= 0);
const NET = layout([3, 5, 5, OUT.length]);
const LIT = [1, 2, 2]; // lit path through the hidden layers; it then fans out to every output

export default function IntroOverlay({ variant, onDone }: { variant: IntroVariant; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const skipBtn = useRef<HTMLButtonElement>(null);
  const [merged, setMerged] = useState(false);
  const [stars, setStars] = useState<string[] | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    const overlay = root.current!;
    const name = nameRef.current!;
    const h1 = document.getElementById("hero-name");
    const timers: number[] = [];
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      html.dataset.intro = "done";
      onDone();
    };
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    // First animation on an element uses fill "both"; later ones "forwards" so they don't override it early.
    const play = (el: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => el.animate(kf, { easing: EASE, fill: "forwards", ...o });

    // Skip: show the real hero at once (its rest fades up) and fade the overlay off it.
    let stopped = false;
    const skip = () => {
      if (stopped || finished) return;
      stopped = true;
      timers.forEach(clearTimeout);
      html.dataset.intro = "done";
      overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }).onfinish = finish;
    };
    window.addEventListener("intro:skip", skip);

    if (!h1 || window.scrollY > 10) {
      finish();
      return () => window.removeEventListener("intro:skip", skip);
    }
    html.dataset.intro = "run";
    const cs = getComputedStyle(html);
    const accent = `rgb(${cs.getPropertyValue("--c-accent").trim().replace(/ /g, ",")})`;
    const ink = `rgb(${cs.getPropertyValue("--c-fg").trim().replace(/ /g, ",")})`;
    setStars([accent, ink]);

    (async () => {
      // Measure with the real font, or letters land in the wrong places.
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]);
      if (stopped || finished) return;

      // The name sits exactly on the h1, then is moved to the centre and scaled up.
      const r = h1.getBoundingClientRect();
      const hs = getComputedStyle(h1);
      Object.assign(name.style, {
        left: `${r.left}px`, top: `${r.top}px`,
        fontSize: hs.fontSize, fontWeight: hs.fontWeight, letterSpacing: hs.letterSpacing, lineHeight: hs.lineHeight, fontFamily: hs.fontFamily,
      });
      const S = Math.min(1.35, (innerWidth * 0.86) / r.width);
      const assembled = `translate(${innerWidth / 2 - (r.left + r.width / 2)}px, ${innerHeight * 0.47 - (r.top + r.height / 2)}px) scale(${S})`;
      name.style.transform = assembled;

      const letters = [...name.querySelectorAll<HTMLElement>("[data-l]")];
      const sources = new Map([...overlay.querySelectorAll<HTMLElement>("[data-src]")].map((el) => [Number(el.dataset.src), el]));
      const stage = overlay.querySelector<HTMLElement>("[data-stage]")!;
      let flyAt: number;

      if (variant === "retrieved") {
        const frags = [...stage.querySelectorAll<HTMLElement>("[data-frag]")];
        frags.forEach((f, i) => play(f, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { delay: 30 * i, duration: 420, fill: "both" }));
        const scan = stage.querySelector<HTMLElement>("[data-scan]")!;
        play(scan, [{ transform: "translateX(-4vw)", opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { transform: "translateX(104vw)", opacity: 0 }], { delay: 300, duration: 620, easing: "linear", fill: "both" });
        // As the scan line passes each fragment, its letter lights up (or the decoy dims).
        frags.forEach((f) => {
          const box = f.getBoundingClientRect();
          if (!box.width) return; // hidden on this screen size
          const t = 300 + 620 * ((box.left + box.width / 2) / innerWidth);
          const hit = f.querySelector<HTMLElement>("[data-src]");
          if (hit) {
            play(hit, [{ color: accent }], { delay: t, duration: 140 });
            play(f, [{ borderColor: accent }], { delay: t, duration: 140 });
          } else play(f, [{ opacity: 0.3 }], { delay: t, duration: 200 });
          play(f, [{ opacity: 0 }], { delay: 950, duration: 300 });
        });
        flyAt = 950;
      } else {
        // Draw the network layer by layer, run a signal through it, light the outputs.
        stage.querySelectorAll<SVGElement>("[data-edge]").forEach((e) => play(e, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { delay: 150 * Number(e.dataset.edge) + 80, duration: 280, fill: "both" }));
        stage.querySelectorAll<SVGElement>("[data-node]").forEach((n) => play(n, [{ opacity: 0, transform: "scale(0.2)" }, { opacity: 1, transform: "none" }], { delay: 150 * Number(n.dataset.node), duration: 260, fill: "both" }));
        stage.querySelectorAll<SVGElement>("[data-lit]").forEach((e) => play(e, [{ stroke: accent, strokeOpacity: 0.95 }], { delay: 700 + 110 * Number(e.dataset.lit), duration: 120 }));
        stage.querySelectorAll<SVGElement>("[data-litnode]").forEach((n) => play(n, [{ fill: accent }], { delay: 700 + 110 * Number(n.dataset.litnode), duration: 120 }));
        play(stage, [{ opacity: 0 }], { delay: 1050, duration: 380 });
        flyAt = 1000;
      }

      // Letters appear on top of their source, then fly into the name, turning from accent to ink.
      letters.forEach((el, i) => {
        const src = sources.get(i);
        if (!src) return;
        const a = src.getBoundingClientRect();
        const b = el.getBoundingClientRect();
        const from = `translate(${(a.left + a.width / 2 - (b.left + b.width / 2)) / S}px, ${(a.top + a.height / 2 - (b.top + b.height / 2)) / S}px) scale(${Math.max(a.height / b.height, 0.08)})`;
        const delay = flyAt + 22 * i;
        play(el, [{ opacity: 1 }], { delay, duration: 1 });
        play(src, [{ opacity: 0 }], { delay, duration: 1 });
        play(el, [{ transform: from, color: accent }, { transform: "none", color: ink }], { delay, duration: 480, easing: EASE_IN_OUT, fill: "both" });
      });

      const landed = flyAt + 22 * LETTERS.length + 480;
      const cite = name.querySelector("[data-cite]");
      if (cite) play(cite, [{ opacity: 0, transform: "scale(0.3)" }, { opacity: 1, transform: "scale(1.15)", offset: 0.7 }, { opacity: 1, transform: "none" }], { delay: landed - 80, duration: 240, fill: "both" });
      at(landed + 10, () => setMerged(true)); // plain text from here: identical kerning to the h1

      // Morph into the real headline while the backdrop fades and the rest of the hero rises.
      const morph = Math.max(landed + 60, 1750);
      at(morph, () => {
        play(name, [{ transform: assembled }, { transform: "none" }], { duration: 500, easing: EASE_IN_OUT });
        play(backdrop.current!, [{ opacity: 0 }], { duration: 450 });
        play(skipBtn.current!, [{ opacity: 0 }], { duration: 200 });
        if (cite) play(cite, [{ opacity: 0 }], { duration: 200 });
      });
      // The rest of the hero rises once the name has nearly landed, so text never overlaps mid-flight.
      at(morph + 300, () => { html.dataset.intro = "reveal"; });
      at(morph + 510, finish);
    })();

    return () => {
      window.removeEventListener("intro:skip", skip);
      timers.forEach(clearTimeout);
    };
  }, [variant, onDone]);

  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;

  return (
    <div ref={root} className="fixed inset-0 z-[60]">
      <div ref={backdrop} className="absolute inset-0 bg-paper" aria-hidden="true">
        {stars && (
          <Galaxy
            lightMode
            transparent
            starColors={stars}
            mouseInteraction={false}
            clickWarp={false}
            layers={small ? 3 : 4}
            dpr={small ? 1 : 1.5}
            density={1.1}
            glowIntensity={0.35}
            twinkleIntensity={0.4}
            starSpeed={0.4}
            opacity={0.55}
          />
        )}
        <div data-stage className="absolute inset-0 overflow-hidden">
          {variant === "retrieved" ? (
            <>
              {FRAGMENTS.map((f) => {
                const decoy = f.letter === undefined;
                return (
                  <span
                    key={f.text}
                    data-frag
                    className={`absolute whitespace-nowrap rounded-full border border-rule bg-paper/80 px-2.5 py-1 font-mono text-xs text-muted shadow-soft sm:text-sm ${decoy ? "hidden sm:block" : ""}`}
                    style={{ left: `${f.x}%`, top: `${f.y}%`, opacity: 0 }}
                  >
                    {decoy ? f.text : (
                      <>
                        {f.text.slice(0, f.at)}
                        <span data-src={f.letter} className="inline-block font-medium">{f.text[f.at!]}</span>
                        {f.text.slice(f.at! + 1)}
                      </>
                    )}
                  </span>
                );
              })}
              <div data-scan className="absolute inset-y-0 left-0 w-px bg-accent/70" style={{ opacity: 0 }}>
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-accent/10 to-transparent" />
              </div>
            </>
          ) : (
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute left-1/2 top-[44%] w-[min(92vw,640px)] -translate-x-1/2 -translate-y-1/2">
              {NET.slice(0, -1).map((layer, l) =>
                layer.map((p, i) =>
                  NET[l + 1].map((q, j) => {
                    const lit = LIT[l] === i && (l === NET.length - 2 || LIT[l + 1] === j);
                    return (
                      <line
                        key={`${l}-${i}-${j}`}
                        x1={p.x} y1={p.y} x2={q.x} y2={q.y}
                        pathLength={1} strokeDasharray={1}
                        data-edge={l} data-lit={lit ? l : undefined}
                        className="stroke-fg" strokeOpacity={0.16} strokeWidth={0.8}
                      />
                    );
                  }),
                ),
              )}
              {NET.map((layer, l) =>
                layer.map((p, i) => {
                  const out = l === NET.length - 1;
                  return (
                    <circle
                      key={`${l}-${i}`}
                      cx={p.x} cy={p.y} r={out ? 7 : 6}
                      data-node={l}
                      data-litnode={out ? l : LIT[l] === i ? l : undefined}
                      data-src={out ? OUT[i] : undefined}
                      className="fill-paper stroke-accent" strokeWidth={1.2}
                      style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    />
                  );
                }),
              )}
            </svg>
          )}
        </div>
      </div>

      <div ref={nameRef} className="fixed whitespace-nowrap text-fg" style={{ transformOrigin: "center" }} aria-hidden="true">
        {merged ? profile.name : LETTERS.map((c, i) => (
          <span key={i} data-l className="inline-block" style={{ opacity: 0 }}>{c === " " ? "\u00A0" : c}</span>
        ))}
        {variant === "retrieved" && (
          <sup data-cite className="absolute left-full top-[0.08em] ml-[0.08em] font-mono text-[0.2em] font-medium text-accent" style={{ opacity: 0 }}>
            [1]
          </sup>
        )}
      </div>

      <button ref={skipBtn} className="absolute bottom-5 right-5 rounded-full border border-rule bg-paper/90 px-4 py-2 text-sm text-muted shadow-soft hover:text-fg">
        Skip intro
      </button>
    </div>
  );
}
