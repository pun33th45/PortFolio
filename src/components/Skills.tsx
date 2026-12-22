"use client";
import { useEffect, useState } from "react";
import { projects, skillRows } from "@/data/site";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Projects whose stack names this skill as a whole word ("Java" matches "Java 17", not "JavaScript"). */
function usedIn(skill: string) {
  const re = new RegExp(`(^|[^\\w])${escape(skill)}(?![\\w])`, "i");
  return projects.flatMap((p, i) => (p.stack.some((s) => re.test(s)) ? [{ p, n: num(i) }] : []));
}

// Logo paths (src/data/logos.ts, ~20 kB gzip) load after the page is interactive; until then the slot stays empty.
function Logo({ skill, logos }: { skill: string; logos: Record<string, string> | null }) {
  if (!logos) return <span aria-hidden="true" className="h-4 w-4" />;
  const path = logos[skill];
  if (!path)
    return (
      <span aria-hidden="true" className="grid h-4 w-4 place-items-center rounded-sm border border-current text-[9px] font-semibold leading-none">
        {skill[0]}
      </span>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d={path} />
    </svg>
  );
}

/**
 * Skills as two logo rows scrolling in opposite directions (CSS only, see .loop in globals.css).
 * Hovering, focusing or tapping a chip highlights the project rows that use it (data-lit) and names them below.
 */
export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [logos, setLogos] = useState<Record<string, string> | null>(null);
  const active = hovered ?? pinned;

  useEffect(() => {
    import("@/data/logos").then((m) => setLogos(m.logos));
  }, []);
  const uses = active ? usedIn(active) : [];

  useEffect(() => {
    const ids = (active ? usedIn(active) : []).map(({ p }) => `project-${p.id}`);
    document.querySelectorAll<HTMLElement>(".project-row").forEach((row) => row.toggleAttribute("data-lit", ids.includes(row.id)));
    document.getElementById("work")?.toggleAttribute("data-skill", Boolean(active));
  }, [active]);

  // A render function, not a component: a component declared here would remount on every hover and lose focus.
  // The second copy of each list exists only to close the loop, so it is hidden from assistive tech and the tab order.
  const chipFor = (skill: string, copy: boolean) => (
    <li key={skill}>
      <button
        type="button"
        tabIndex={copy ? -1 : undefined}
        aria-pressed={pinned === skill}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(skill)}
        onPointerLeave={() => setHovered(null)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(skill)}
        onBlur={() => setHovered(null)}
        onClick={() => setPinned(pinned === skill ? null : skill)}
        className={`flex items-center gap-2 whitespace-nowrap rounded-full border bg-surface px-3 py-1.5 text-sm transition duration-200 motion-reduce:transition-none ${
          active === skill ? "scale-105 border-accent text-accent" : "border-rule text-fg/85 hover:scale-105 hover:border-accent hover:text-accent"
        }`}
      >
        <Logo skill={skill} logos={logos} />
        {skill}
      </button>
    </li>
  );

  return (
    <section id="skills" className="mx-auto max-w-page px-5 py-10 sm:px-8">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h2>

      <div className="mt-5 space-y-3">
        {skillRows.map((row, r) => (
          <div
            key={row.label}
            role="group"
            aria-label={row.label}
            className="loop py-1"
            data-dir={r % 2 ? "right" : "left"}
            // About 2.4s per chip keeps both rows moving at a similar speed despite different lengths.
            style={{ "--dur": `${row.skills.length * 2.4}s` } as React.CSSProperties}
          >
            <div className="loop-track">
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy || undefined} className={`loop-list flex gap-2.5 pr-2.5 ${copy ? "loop-copy" : ""}`}>
                  {row.skills.map((s) => chipFor(s, copy))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm text-muted">
        {!active
          ? "Hover or tap a skill to see which projects use it."
          : uses.length
            ? <>
                <span className="text-fg">{active}</span> is used in{" "}
                {uses.map(({ p, n }, k) => (
                  <span key={p.id}>
                    {k > 0 && (k === uses.length - 1 ? " and " : ", ")}
                    <a href={`#project-${p.id}`} className="text-accent underline-offset-4 hover:underline">{n} {p.title}</a>
                  </span>
                ))}
                .
              </>
            : <><span className="text-fg">{active}</span> isn&apos;t part of these six projects.</>}
      </p>
    </section>
  );
}
