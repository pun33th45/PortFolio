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
      <div className="fixed bottom-3 right-3 z-50 rounded-full shadow-lift sm:bottom-4 sm:right-4" hidden={open}>
        {/* The star only runs while hovered or keyboard-focused ("reveal"), so nothing animates at rest. */}
        <StarBorder
          id="chat-launcher"
          onClick={() => { setLoaded(true); setOpen(true); }}
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label="Ask AI about Puneeth"
          hover="reveal"
          color={theme.accent}
          radius={16}
          backgroundColor="rgb(var(--c-surface))"
          textColor="rgb(var(--c-fg))"
          borderColor="rgb(var(--c-accent) / 0.4)"
          className="text-xs"
          style={{ padding: "0.45rem 0.8rem", gap: "0.375rem" }}
        >
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--c-accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
            <path d="M12 8.5v.01M9 12h.01M15 12h.01" />
          </svg>
          Ask AI
        </StarBorder>
      </div>
      {loaded && <ChatPanel open={open} onClose={close} />}
    </>
  );
}
