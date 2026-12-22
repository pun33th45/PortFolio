"use client";
import { useEffect, useRef, useState } from "react";
import { theme } from "@/data/themes";
import type { Loose } from "./reactbits/loose";

/**
 * The hero name. It renders as plain text first (fast first paint, and the intro animates it), then swaps
 * to React Bits TechText once the intro has handed over. The text stays in the h1 for screen readers and search.
 */
export default function HeroName({ name, className }: { name: string; className: string }) {
  const h1 = useRef<HTMLHeadingElement>(null);
  const [tech, setTech] = useState<{ Comp: Loose; size: number } | null>(null);

  useEffect(() => {
    let alive = true;
    const size = () => parseFloat(getComputedStyle(h1.current!).fontSize);
    const go = () =>
      import("./reactbits/TechText").then((m) => alive && setTech({ Comp: m.default as unknown as Loose, size: size() }));
    const onResize = () => setTech((t) => (t ? { ...t, size: size() } : t));
    addEventListener("resize", onResize);

    const playing = ["play", "run", "reveal"].includes(document.documentElement.dataset.intro ?? "");
    if (playing) {
      addEventListener("intro:done", go, { once: true });
      addEventListener("intro:skip", go, { once: true });
    } else go();
    return () => {
      alive = false;
      removeEventListener("resize", onResize);
      removeEventListener("intro:done", go);
      removeEventListener("intro:skip", go);
    };
  }, []);

  return (
    <h1 ref={h1} id="hero-name" className={className}>
      <span className={tech ? "sr-only" : undefined}>{name}</span>
      {tech && (
        // The canvas box is 1.6em tall so TechText never shrinks the glyphs; negative margins keep the h1's 0.95em line.
        <span aria-hidden="true" className="block" style={{ height: tech.size * 1.6, margin: `${-tech.size * 0.325}px 0`, width: `min(100%, ${tech.size * 6.4}px)` }}>
          <tech.Comp text={name} fontSize={tech.size} fontWeight={600} letterSpacing={-0.025} align="left" color={theme.fg} accentColor={theme.accent} sweep={false} />
        </span>
      )}
    </h1>
  );
}
