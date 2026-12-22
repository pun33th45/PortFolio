"use client";
// Dev-only preview switcher (rendered only when NODE_ENV is development).
// TODO(puneeth): once a palette and an intro are chosen, delete this file, the other themes in themes.ts,
// the unchosen intro stage in IntroOverlay.tsx, and the dev-theme script in layout.tsx.
import { useEffect, useState } from "react";
import { themes } from "@/data/themes";

const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export default function DevToggle() {
  const [theme, setTheme] = useState("paper");
  const [intro, setIntro] = useState("retrieved");
  useEffect(() => {
    setTheme(get("dev-theme") ?? "paper");
    setIntro(get("dev-intro") ?? "retrieved");
  }, []);

  const pickTheme = (id: string) => {
    setTheme(id);
    set("dev-theme", id);
    document.documentElement.dataset.theme = id;
  };
  const pickIntro = (v: string) => { setIntro(v); set("dev-intro", v); };
  const replay = () => {
    try { sessionStorage.removeItem("intro-seen"); } catch {}
    window.scrollTo(0, 0);
    location.reload();
  };

  const btn = (on: boolean) => `rounded-full px-2.5 py-1 ${on ? "bg-fg text-paper" : "hover:bg-surface"}`;
  return (
    <div className="fixed bottom-4 left-4 z-[70] flex flex-wrap items-center gap-1 rounded-2xl border border-rule bg-paper/95 p-1.5 font-mono text-xs shadow-lift">
      {Object.entries(themes).map(([id, t], i) => (
        <button key={id} className={btn(theme === id)} onClick={() => pickTheme(id)} title={t.name}>{"ABC"[i]} {id}</button>
      ))}
      <span className="mx-1 h-4 w-px bg-rule" />
      {["retrieved", "network"].map((v) => (
        <button key={v} className={btn(intro === v)} onClick={() => pickIntro(v)}>{v}</button>
      ))}
      <button className={btn(false)} onClick={replay}>replay</button>
    </div>
  );
}
