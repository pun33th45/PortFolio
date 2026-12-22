"use client";
import { useEffect, useRef, useState } from "react";
import { CHAT_MAX_CHARS } from "@/lib/chat-config";
import { theme } from "@/data/themes";
import ContextMeterJs from "./reactbits/ContextMeter";
import SourceStackJs from "./reactbits/SourceStack";
import { loose } from "./reactbits/loose";

const ContextMeter = loose(ContextMeterJs);
const SourceStack = loose(SourceStackJs);

type Source = { title: string; href: string };
type Msg = { role: "user" | "assistant"; content: string; notice?: boolean; sources?: Source[] };

/** How many past messages go back to the model with each question (the server accepts up to 10 in total). */
const MEMORY = 8;
const remembered = (messages: Msg[]) => messages.filter((m) => !m.notice && m.content).slice(-MEMORY);

/** The site sections the server retrieved for this answer (X-Chat-Sources header). */
function readSources(res: Response): Source[] {
  try {
    const list = JSON.parse(decodeURIComponent(res.headers.get("X-Chat-Sources") ?? "")) as Source[];
    return Array.isArray(list) ? list.filter((s) => s.href?.startsWith("#")) : [];
  } catch {
    return [];
  }
}

/** The sections an answer drew on, as a compact stack; a click jumps there and closes the chat. */
function Sources({ sources, onNavigate }: { sources: Source[]; onNavigate: () => void }) {
  return (
    <div className="mt-2" onClickCapture={(e) => (e.target as Element).closest("a[href^='#']") && onNavigate()}>
      <SourceStack
        sources={sources.map((s) => ({ publisher: s.title, title: "Jump to this section", href: s.href, color: "#2A2A30" }))}
        label={sources.length === 1 ? "Source" : "Sources"}
        showExcerpt={false}
        newTab={false}
        width="100%"
        surfaceColor="rgb(var(--c-paper))"
        color="rgb(var(--c-fg))"
      />
    </div>
  );
}

const SUGGESTIONS = [
  "What's his strongest ML project?",
  "Is he available?",
  "How did ChronoLegal perform?",
  "What has he built with voice AI?",
];

/** Renders [text](#anchor) links; any other link the model writes stays plain text. */
function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\((#[\w-]+)\)$/);
        return m ? (
          <a key={i} href={m[2]} onClick={onNavigate} className="text-accent underline underline-offset-4">{m[1]}</a>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showHow, setShowHow] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const memory = remembered(messages);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [messages]);

  async function ask(question: string) {
    const q = question.trim().slice(0, CHAT_MAX_CHARS);
    if (!q || busy) return;
    // Only completed question/answer pairs go back as history; notices (errors) never do.
    const history = remembered(messages).map(({ role, content }) => ({ role, content }));
    setMessages((m) => [...m, { role: "user", content: q }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    let sources: Source[] = [];
    const update = (content: string, notice = false) =>
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", content, notice, sources }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: q }] }),
      });
      sources = readSources(res);
      if (!res.ok || !res.body) {
        const { error } = await res.json().catch(() => ({ error: "" }));
        // Drop the unanswered question from history by marking both as notices.
        // Sources stay: when the assistant is offline (503) they still point to the right sections.
        setMessages((m) => [...m.slice(0, -2), { ...m[m.length - 2], notice: true }, { role: "assistant", content: error || "Something went wrong. Try again.", notice: true, sources }]);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        update(text);
      }
    } catch {
      update("Couldn't reach the assistant. Check your connection and try again.", true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-labelledby="chat-title"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className={`${open ? "flex" : "hidden"} fixed bottom-4 right-4 z-50 h-[min(36rem,calc(100svh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col rounded-3xl border border-rule bg-surface shadow-lift`}
    >
      <div className="flex items-center justify-between border-b border-rule px-4 py-3">
        <h2 id="chat-title" className="font-semibold">Ask about Puneeth</h2>
        <button onClick={onClose} className="rounded-full px-3 py-1 text-sm text-muted hover:text-fg">Close</button>
      </div>

      {memory.length > 0 && (
        <div className="border-b border-rule px-4 py-2">
          <ContextMeter
            title="Chat memory"
            unit="messages"
            limit={MEMORY}
            segments={16}
            width="100%"
            radius={18}
            items={[
              { label: "Your questions", tokens: memory.filter((m) => m.role === "user").length, color: theme.accent },
              { label: "Answers", tokens: memory.filter((m) => m.role === "assistant").length, color: theme.muted },
            ]}
            surfaceColor="rgb(var(--c-paper))"
            color="rgb(var(--c-fg))"
          />
        </div>
      )}

      <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-muted">Answers come only from this site&apos;s content. Try:</p>
            <ul className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button onClick={() => ask(s)} className="rounded-full border border-rule px-3 py-1.5 text-left hover:border-accent">{s}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="ml-8 rounded-xl bg-paper px-3 py-2 text-fg/90">{m.content}</p>
          ) : (
            <div key={i} className="mr-4">
              <p className={`leading-relaxed ${m.notice ? "text-muted" : "text-fg"}`}>
                {m.content ? <Answer text={m.content} onNavigate={onClose} /> : <span className="text-muted">Thinking…</span>}
              </p>
              {/* Shown once the answer has finished streaming. */}
              {m.sources && m.sources.length > 0 && !(busy && i === messages.length - 1) && <Sources sources={m.sources} onNavigate={onClose} />}
            </div>
          ),
        )}
      </div>

      {showHow && (
        <div className="border-t border-rule px-4 py-3 text-xs leading-relaxed text-muted">
          <p className="font-medium text-fg">How this works</p>
          <ol className="mt-1 list-decimal space-y-1 pl-4">
            <li>The site&apos;s content file is split into chunks: one per project, job, education, skills and contact.</li>
            <li>Your question is matched against them with BM25 keyword ranking. At this size that beats a vector database.</li>
            <li>The best matches go to Claude with strict rules: answer only from them, in 2–4 sentences, and link the section used.</li>
            <li>The answer streams back. Questions are capped at {CHAT_MAX_CHARS} characters, with per-minute and daily limits.</li>
          </ol>
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="border-t border-rule p-3">
        <div className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">Your question</label>
          <input
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={CHAT_MAX_CHARS}
            placeholder="Ask a question"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-full border border-rule bg-paper px-4 py-2 text-sm placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button type="submit" disabled={busy || !input.trim()} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent disabled:opacity-40">
            Ask
          </button>
        </div>
        <div className="mt-2 flex justify-between px-1 text-xs text-muted">
          <button type="button" onClick={() => setShowHow((v) => !v)} aria-expanded={showHow} className="underline underline-offset-4 hover:text-fg">
            How this works
          </button>
          <span aria-hidden="true">{input.length}/{CHAT_MAX_CHARS}</span>
        </div>
      </form>
    </div>
  );
}
