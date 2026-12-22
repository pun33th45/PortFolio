"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { projects } from "@/data/site";
import ScrollExpandJs from "./reactbits/ScrollExpand";
import { loose } from "./reactbits/loose";

const ScrollExpand = loose(ScrollExpandJs);
const LineSpiral = loose(dynamic(() => import("./reactbits/LineSpiral"), { ssr: false }));

/**
 * Opens Selected work: React Bits ScrollExpand grows a LineSpiral (WebGL) frame to full screen as you scroll,
 * then lists the projects over it. Mounted after hydration (it sits below the hero) and skipped under reduced
 * motion, where it would only be two screens of scrolling. LineSpiral pauses itself when off-screen.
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
      className="work-reel"
      mediaNode={<LineSpiral colors={["#e6fbff", "#67e8f9", "#0891b2"]} dpr={narrow ? 1 : undefined} clickBurst={false} />}
      title="Selected work"
      scrollHint="Scroll"
      useWindowScroll
      startWidth={narrow ? 84 : 56}
      startHeight={narrow ? 46 : 54}
      startRadius={20}
      mediaZoom={1.3}
      scrollDistance={0.8}
      holdDistance={0.25}
      overlayScrim={0.55}
    >
      <p className="text-2xl font-semibold tracking-tight text-white sm:text-5xl">{projects.length} projects</p>
      <p className="mt-3 max-w-xl text-lg text-white/80">{projects.map((p) => p.title).join(", ")}.</p>
      <a href="#work-list" className="mt-6 rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow">
        See the projects
      </a>
    </ScrollExpand>
  );
}
