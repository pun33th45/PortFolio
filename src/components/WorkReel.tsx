"use client";
import { useEffect, useState } from "react";
import { projects } from "@/data/site";
import ScrollExpandJs from "./reactbits/ScrollExpand";
import { loose } from "./reactbits/loose";

const ScrollExpand = loose(ScrollExpandJs);
const p = projects[0]; // ChronoLegal: the only project with a clean screen recording

/**
 * Opens Selected work: React Bits ScrollExpand grows a 10 s ChronoLegal clip to full screen as you scroll,
 * then shows the project over it. Mounted after hydration (it sits below the hero) and skipped under reduced
 * motion, where it would only be two screens of scrolling. Phones get a wider, shorter frame for the wide clip.
 */
export default function WorkReel() {
  const [mode, setMode] = useState<"wide" | "narrow" | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMode(matchMedia("(min-width: 768px)").matches ? "wide" : "narrow");
  }, []);

  if (!mode) return null;
  const narrow = mode === "narrow";
  return (
    <ScrollExpand
      className={narrow ? "work-reel work-reel--narrow" : "work-reel"}
      src="/work/chronolegal-loop.mp4"
      poster="/work/chronolegal-loop.jpg"
      mediaType="video"
      title={p.title}
      scrollHint="Scroll"
      useWindowScroll
      startWidth={narrow ? 88 : 56}
      startHeight={narrow ? 26 : 54}
      startRadius={20}
      mediaZoom={narrow ? 1.6 : 1.3}
      scrollDistance={0.8}
      holdDistance={0.25}
      overlayScrim={0.7}
    >
      <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-black/70 px-6 py-6 backdrop-blur-md sm:px-10 sm:py-8">
      <p className="font-mono text-sm text-white/70">01 {p.title}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-5xl">{p.tagline}</p>
      <p className="mt-3 text-lg text-accent">{p.proof}</p>
      <a
        href={p.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow"
      >
        View on GitHub<span className="sr-only"> (opens in a new tab)</span>
      </a>
      </div>
    </ScrollExpand>
  );
}
