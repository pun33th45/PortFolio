"use client";
// The Galaxy star field: behind the intro's fragments, then carried on as the hero's background (the same
// instance, moved by CSS only; see #hero-sky in globals.css). Capable desktops only. The intro itself is plain
// inline JS (introScript.ts) and does not wait for this. Galaxy pauses itself when scrolled off-screen.
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Galaxy.jsx is untyped; its props are all optional.
const Galaxy = dynamic(() => import("./Galaxy"), { ssr: false }) as React.ComponentType<Record<string, unknown>>;

/** Stars only where they cost nothing noticeable: large screen, mouse, enough cores, no data saver. */
function canAffordGalaxy() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    matchMedia("(min-width: 1024px) and (pointer: fine)").matches &&
    (nav.hardwareConcurrency ?? 0) >= 6 &&
    (nav.deviceMemory ?? 8) >= 4 &&
    !nav.connection?.saveData
  );
}

export default function IntroGate() {
  const [sky, setSky] = useState<{ el: HTMLElement; colors: string[] } | null>(null);

  useEffect(() => {
    const el = document.getElementById("hero-sky");
    if (!el || !canAffordGalaxy()) return;
    const cs = getComputedStyle(document.documentElement);
    const color = (v: string) => `rgb(${cs.getPropertyValue(v).trim().replace(/ /g, ",")})`;
    setSky({ el, colors: [color("--c-accent"), color("--c-fg")] });
  }, []);

  if (!sky) return null;
  return createPortal(
    <Galaxy transparent starColors={sky.colors} mouseInteraction={false} clickWarp={false} layers={4} dpr={1} density={1} glowIntensity={0.3} twinkleIntensity={0.4} starSpeed={0.4} opacity={0.6} />,
    sky.el,
  );
}
