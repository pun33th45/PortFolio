import { archive } from "@/data/site";
import { ProjectLinks, SectionHeading } from "./ui";

// Phase 1: collapsed list via native <details>. Phase 2 adds category filters.
export default function Archive() {
  return (
    <section id="archive" className="mx-auto max-w-page px-5 py-20 sm:px-8">
      <SectionHeading title="Archive" intro="Everything else I've built: experiments, tools and earlier projects." />
      <details className="group rounded-xl border border-rule">
        <summary className="cursor-pointer select-none px-5 py-4 font-medium marker:text-accent">
          Show all {archive.length} projects
        </summary>
        <ul className="divide-y divide-rule border-t border-rule">
          {archive.map((p) => (
            <li key={p.id} className="grid gap-2 px-5 py-4 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-6">
              <h3 className="font-medium">{p.title}</h3>
              <div>
                <p className="text-sm text-fg/85">{p.summary}</p>
                <p className="mt-1 font-mono text-xs text-muted">{p.tags.join(", ")}</p>
              </div>
              <ProjectLinks p={p} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
