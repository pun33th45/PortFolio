import { selectedWork } from "@/data/site";
import { ProjectLinks, SectionHeading, Tags } from "./ui";

// Phase 1: static list. Phase 2 turns these into case studies with an expanded view.
export default function Work() {
  const [featured, ...rest] = selectedWork;
  return (
    <section id="work" className="mx-auto max-w-page px-5 py-20 sm:px-8">
      <SectionHeading title="Selected work" intro="Five projects that show how I take an AI idea from model to something people can use." />

      <article className="rounded-2xl border border-rule bg-surface p-6 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{featured.title}</h3>
        <p className="mt-3 max-w-2xl text-lg text-fg/90">{featured.summary}</p>
        <p className="mt-4 max-w-2xl text-muted">{featured.caseStudy?.approach}</p>
        <div className="mt-6 space-y-4"><Tags tags={featured.tags} /><ProjectLinks p={featured} /></div>
      </article>

      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {rest.map((p) => (
          <li key={p.id} className="grid gap-3 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
            <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
            <div className="space-y-3">
              <p className="text-fg/90">{p.summary}</p>
              <Tags tags={p.tags} />
              <ProjectLinks p={p} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
