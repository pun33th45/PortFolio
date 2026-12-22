import { languages, projects, stack } from "@/data/site";
import { SectionHeading } from "./ui";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Index numbers (01–06) of the projects whose stack names this tool as a whole word ("Java" ≠ "JavaScript"). */
function citations(tool: string) {
  const re = new RegExp(`(^|[^\\w])${escape(tool)}(?![\\w])`, "i");
  return projects.flatMap((p, i) => (p.stack.some((s) => re.test(s)) ? [{ n: String(i + 1).padStart(2, "0"), p }] : []));
}

/**
 * The stack as the path a request takes through one of these systems, left to right
 * (top to bottom on mobile). Each tool cites the projects that use it, like the [1] in the intro.
 */
export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
      <SectionHeading
        title="Skills"
        intro="The tools at each step a request takes through what I build. Cyan numbers cite the projects above that use them."
      />
      <p className="mb-8 font-mono text-sm text-muted">
        Written in <span className="text-fg">{languages.slice(0, -1).join(", ")}</span> and <span className="text-fg">{languages.at(-1)}</span>
      </p>

      <ol className="relative grid gap-8 border-l border-rule pl-6 md:grid-cols-5 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
        {stack.map((s, i) => (
          <li key={s.layer} className="relative">
            {/* A station on the request path: on the line at the left (mobile) or top (desktop). */}
            <span
              aria-hidden="true"
              className={`absolute -left-[1.85rem] top-1.5 h-2.5 w-2.5 rounded-full border border-accent md:-top-[2.35rem] md:left-0 ${i === 0 ? "bg-accent shadow-glow" : "bg-paper"}`}
            />
            <h3 className="font-semibold">{s.layer}</h3>
            <p className="mt-0.5 text-sm text-muted">{s.note}</p>
            {/* Wrapped on mobile to keep the section short; one per line in the desktop columns. */}
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 md:mt-4 md:block md:space-y-1.5">
              {s.tools.map((t) => {
                const cites = citations(t);
                return (
                  <li key={t} className="text-sm text-fg/90">
                    {t}
                    {cites.map(({ n, p }) => (
                      <a
                        key={n}
                        href={`#project-${p.id}`}
                        className="ml-1 align-super font-mono text-[10px] text-accent hover:underline"
                      >
                        {n}
                        <span className="sr-only"> (used in {p.title})</span>
                      </a>
                    ))}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
