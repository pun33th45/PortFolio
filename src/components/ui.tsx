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
  const repos = [p.links.github ?? []].flat();
  const links = [
    ...repos.map((href, i) => ({ href, label: repos.length > 1 ? `GitHub ${i + 1}` : "GitHub" })),
    ...(p.links.demo ? [{ href: p.links.demo, label: "Live demo" }] : []),
    ...(p.links.video ? [{ href: p.links.video, label: "Video" }] : []),
  ];
  return (
    <ul className="flex gap-4 text-sm">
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
