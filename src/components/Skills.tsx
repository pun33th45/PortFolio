"use client";
import { useEffect, useState } from "react";
import { languages, projects, stack } from "@/data/site";
import { SectionHeading } from "./ui";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Projects whose stack names this skill as a whole word ("Java" matches "Java 17", not "JavaScript"). */
function usedIn(skill: string) {
  const re = new RegExp(`(^|[^\\w])${escape(skill)}(?![\\w])`, "i");
  return projects.flatMap((p, i) => (p.stack.some((s) => re.test(s)) ? [{ p, n: num(i) }] : []));
}

const chip =
  "rounded-full border px-2.5 py-1 font-mono text-xs transition-colors motion-reduce:transition-none";

/**
 * Skills as a pipeline: five stages joined by a line with a travelling pulse (down the side on mobile).
 * Hovering, focusing or tapping a chip highlights the project rows that use it (data-lit, see globals.css)
 * and names them in the line below, which matters when the rows are off screen.
 */
export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [open, setOpen] = useState<string[]>([]);
  const active = hovered ?? pinned;
  const uses = active ? usedIn(active) : [];

  useEffect(() => {
    const ids = (active ? usedIn(active) : []).map(({ p }) => `project-${p.id}`);
    document.querySelectorAll<HTMLElement>(".project-row").forEach((row) => row.toggleAttribute("data-lit", ids.includes(row.id)));
    document.getElementById("work")?.toggleAttribute("data-skill", Boolean(active));
  }, [active]);

  // A render function, not a component: a component declared here would remount on every hover and lose focus.
  const chipFor = (skill: string) => (
    <li key={skill}>
      <button
        type="button"
        aria-pressed={pinned === skill}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(skill)}
        onPointerLeave={() => setHovered(null)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(skill)}
        onBlur={() => setHovered(null)}
        onClick={() => setPinned(pinned === skill ? null : skill)}
        className={`${chip} ${active === skill ? "border-accent text-accent" : "border-rule bg-surface text-fg/85 hover:border-accent/60"}`}
      >
        {skill}
      </button>
    </li>
  );

  return (
    <section id="skills" className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
      <SectionHeading
        title="Skills"
        intro={`${languages.slice(0, -1).join(", ")} and ${languages.at(-1)}, across every stage of the pipeline. Hover or tap a skill to see which projects use it.`}
      />

      <div className="relative">
        {/* The pipeline line and its pulse: across the top on desktop, down the side on mobile. */}
        <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-rule md:bottom-auto md:left-0 md:right-0 md:top-[5px] md:h-px md:w-auto">
          {/* The track spans the line; moving it by 100% of its own size carries the dot end to end (transform only). */}
          <span className="pipe-track absolute inset-0">
            <span className="absolute -left-[2.5px] -top-[2.5px] h-1.5 w-1.5 rounded-full bg-accent shadow-glow" />
          </span>
        </div>

        <ol className="grid gap-5 pl-6 md:grid-cols-5 md:gap-6 md:pl-0 md:pt-7">
          {stack.map((s, i) => {
            const expanded = open.includes(s.stage);
            return (
              <li key={s.stage} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-1 h-[11px] w-[11px] rounded-full border border-accent md:-top-7 md:left-0 ${i === 0 ? "bg-accent" : "bg-paper"}`}
                />
                <h3 className="text-sm font-semibold">{s.stage}</h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {s.key.map(chipFor)}
                  {expanded && s.more.map(chipFor)}
                  {s.more.length > 0 && (
                    <li>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={expanded ? `Show fewer ${s.stage} skills` : `Show ${s.more.length} more ${s.stage} skills`}
                        onClick={() => setOpen(expanded ? open.filter((x) => x !== s.stage) : [...open, s.stage])}
                        className={`${chip} border-dashed border-rule text-muted hover:text-fg`}
                      >
                        {expanded ? "less" : `+${s.more.length}`}
                      </button>
                    </li>
                  )}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>

      <p aria-live="polite" className="mt-5 min-h-[1.5rem] text-sm text-muted">
        {!active
          ? "Each chip lights up the projects that use it."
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
