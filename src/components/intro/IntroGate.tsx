"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { IntroVariant } from "./IntroOverlay";

const IntroOverlay = dynamic(() => import("./IntroOverlay"), { ssr: false });

/** Mounts the intro only when the inline script in page.tsx chose to play it (first visit this session). */
export default function IntroGate() {
  const [variant, setVariant] = useState<IntroVariant | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    // Too late (slow network): the CSS failsafe has already lifted the cover, so don't play over the page.
    if (performance.now() > 3500) {
      html.dataset.intro = "done";
      return;
    }
    let v: IntroVariant = "retrieved";
    try {
      if (localStorage.getItem("dev-intro") === "network") v = "network";
    } catch {}
    setVariant(v);
  }, []);

  const done = useCallback(() => setVariant(null), []);
  return variant ? <IntroOverlay variant={variant} onDone={done} /> : null;
}
