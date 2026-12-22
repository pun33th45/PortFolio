"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Both load in their own chunk after the hero has painted; the hero text never waits for them.
const Orb = dynamic(() => import("./reactbits/Orb"), { ssr: false });
const DotGrid = dynamic(() => import("./reactbits/DotGrid"), { ssr: false });

type Mode = { kind: "orb" | "dots"; reduced: boolean; small: boolean };

// ponytail: ?hero=dots picks the alternative while Puneeth chooses; delete the loser and this switch after.
export default function HeroArt({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const go = () =>
      setMode({
        kind: new URLSearchParams(location.search).get("hero") === "dots" ? "dots" : "orb",
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        // Below lg the art is a faint backdrop behind the text, so it renders at 1x with fewer dots.
        small: !matchMedia("(min-width: 1024px)").matches,
      });
    // Start once the intro has handed over (or after the first paint when there is no intro).
    const playing = ["play", "run", "reveal"].includes(document.documentElement.dataset.intro ?? "");
    if (!playing) {
      const id = requestAnimationFrame(() => setTimeout(go, 0));
      return () => cancelAnimationFrame(id);
    }
    addEventListener("intro:done", go, { once: true });
    addEventListener("intro:skip", go, { once: true });
    return () => {
      removeEventListener("intro:done", go);
      removeEventListener("intro:skip", go);
    };
  }, []);

  return (
    <div className={className} style={style} aria-hidden="true">
      {mode?.kind === "orb" && (
        <Orb
          colors={["#22D3EE", "#0891B2", "#083344"]}
          hoverIntensity={1.2}
          dpr={mode.small ? 1 : undefined}
          paused={mode.reduced}
          intro={!mode.reduced}
        />
      )}
      {mode?.kind === "dots" && (
        <DotGrid
          dotSize={mode.small ? 4 : 5}
          gap={mode.small ? 22 : 16}
          baseColor="#262b30"
          activeColor="#22D3EE"
          proximity={130}
          fade={0.6}
          dpr={mode.small ? 1 : undefined}
          mouseInteraction={!mode.small}
        />
      )}
    </div>
  );
}
