"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { theme } from "@/data/themes";
import StarBorderJs from "./reactbits/StarBorder";
import { loose } from "./reactbits/loose";

// The panel's code only loads after the first click, keeping it out of the initial JS.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });
const StarBorder = loose(StarBorderJs);

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Return focus to the launcher after it re-renders visible (it is hidden while the panel is open).
  useEffect(() => { if (loaded && !open) document.getElementById("chat-launcher")?.focus(); }, [loaded, open]);
  const close = () => setOpen(false);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 rounded-full shadow-lift" hidden={open}>
        {/* The star only runs while hovered or keyboard-focused ("reveal"), so nothing animates at rest. */}
        <StarBorder
          id="chat-launcher"
          onClick={() => { setLoaded(true); setOpen(true); }}
          aria-expanded={open}
          aria-controls="chat-panel"
          hover="reveal"
          color={theme.accent}
          radius={24}
          backgroundColor="rgb(var(--c-surface))"
          textColor="rgb(var(--c-fg))"
          borderColor="rgb(var(--c-accent) / 0.4)"
          className="text-sm"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Ask about Puneeth
        </StarBorder>
      </div>
      {loaded && <ChatPanel open={open} onClose={close} />}
    </>
  );
}
