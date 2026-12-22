import type { Project } from "@/data/site";

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted" aria-label="Stack">
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

export function ProjectLinks({ p }: { p: Project }) {
  const { github, live, video, demo } = p.links;
  const links = [
    { href: github, label: "GitHub" },
    live && { href: live, label: "Live site" },
    demo && { href: demo, label: "Live demo" },
    video && { href: video, label: "Demo video" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
            {l.label}
            <span className="sr-only"> for {p.title} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The architecture diagram: an ordered pipeline, because the steps really are a sequence. */
export function Pipeline({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol aria-label={label} className="relative space-y-3 border-l border-rule pl-5">
      {steps.map((s, i) => (
        <li key={s} className="relative text-sm leading-snug text-fg/90">
          <span
            aria-hidden="true"
            className="absolute -left-[1.6rem] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-accent/70 bg-paper font-mono text-[9px] text-accent"
          >
            {i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}
