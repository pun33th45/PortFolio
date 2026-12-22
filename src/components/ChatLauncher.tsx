"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The panel's code only loads after the first click, keeping it out of the initial JS.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Return focus to the launcher after it re-renders visible (it is hidden while the panel is open).
  useEffect(() => { if (loaded && !open) button.current?.focus(); }, [loaded, open]);
  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={button}
        onClick={() => { setLoaded(true); setOpen(true); }}
        aria-expanded={open}
        aria-controls="chat-panel"
        hidden={open}
        className="fixed bottom-4 right-4 z-50 rounded-full border border-accent/40 bg-surface px-5 py-3 text-sm font-medium shadow-lg shadow-black/40 transition hover:border-accent"
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" aria-hidden="true" />
        Ask about Puneeth
      </button>
      {loaded && <ChatPanel open={open} onClose={close} />}
    </>
  );
}
