export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-6 max-w-2xl">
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

