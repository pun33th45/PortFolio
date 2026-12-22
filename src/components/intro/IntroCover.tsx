import { profile } from "@/data/site";
import { FRAGMENTS } from "./fragments";

/**
 * The whole intro, server-rendered so the fragments and Skip are on screen in the first frame.
 * Visible only while <html data-intro> is play/run/reveal (globals.css); animated by introRun, which
 * page.tsx inlines right after the hero.
 */
export default function IntroCover() {
  return (
    <>
      {/* The opaque backdrop sits under the hero's star field (z-54, see globals.css), the fragments above it.
          At reveal only the backdrop and fragments fade, so the stars carry on into the hero. */}
      <div id="intro-bg" className="fixed inset-0 z-[53] bg-paper" />
      <div id="intro-cover" className="fixed inset-0 z-[55]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {FRAGMENTS.map((f) => {
            const decoy = f.letter === undefined;
            return (
              <span
                key={f.text}
                data-frag
                className={`absolute whitespace-nowrap rounded-full border border-rule bg-surface/80 px-2.5 py-1 font-mono text-xs text-muted sm:text-sm ${decoy ? "hidden sm:block" : ""}`}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
              >
                {decoy ? f.text : (
                  <>
                    {f.text.slice(0, f.at)}
                    <span data-src={f.letter} className="inline-block">{f.text[f.at!]}</span>
                    {f.text.slice(f.at! + 1)}
                  </>
                )}
              </span>
            );
          })}
          <div data-scan className="absolute inset-y-0 left-0 w-px bg-accent/70 opacity-0">
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-accent/10 to-transparent" />
          </div>
        </div>
        <button className="absolute bottom-5 right-5 rounded-full border border-rule bg-surface/90 px-4 py-2 text-sm text-muted shadow-soft hover:text-fg">
          Skip intro
        </button>
      </div>

      {/* The name the letters assemble into. Outside the cover, so it stays put while the cover fades. */}
      <div id="intro-name" className="fixed z-[56] whitespace-nowrap font-semibold text-fg" style={{ transformOrigin: "center" }} aria-hidden="true">
        {[...profile.name].map((c, i) => (
          <span key={i} data-l className="inline-block opacity-0">{c === " " ? "\u00A0" : c}</span>
        ))}
        <sup data-cite className="absolute left-full top-[0.08em] ml-[0.08em] font-mono text-[0.2em] font-medium text-accent opacity-0 [text-shadow:0_0_14px_rgb(34_211_238/0.7)]">
          [1]
        </sup>
      </div>
    </>
  );
}
