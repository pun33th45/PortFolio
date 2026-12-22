import Image from "next/image";
import { experience, projects, type Project } from "@/data/site";
import CaseStudyDialog from "./CaseStudyDialog";
import { Pipeline, ProjectLinks, SectionHeading, Tags } from "./ui";

export default function Work() {
  const featured = projects.filter((p) => p.size === "featured");
  const standard = projects.filter((p) => p.size === "standard");
  const small = projects.filter((p) => p.size === "small");

  return (
    <section id="work" className="mx-auto max-w-page px-5 py-20 sm:px-8">
      <SectionHeading title="Selected work" intro="Retrieval systems, an AI voice agent, computer vision and test automation, each with the evidence behind it." />
      {featured.map((p) => <Featured key={p.id} p={p} />)}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {standard.map((p) => <Card key={p.id} p={p} />)}
      </div>
      {small.map((p) => <Small key={p.id} p={p} />)}
    </section>
  );
}

function Featured({ p }: { p: Project }) {
  return (
    <article id={`project-${p.id}`} className="rounded-2xl border border-rule bg-surface p-6 sm:p-10">
      <p className="text-muted">{p.tagline}</p>
      <h3 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h3>
      <p className="mt-4 max-w-2xl text-lg text-fg/90">{p.problem}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h4 className="mb-4 font-semibold">How it works</h4>
          <Pipeline steps={p.pipeline} label={`${p.title} pipeline`} />
          {p.notes?.map((n) => <p key={n} className="mt-5 text-sm text-muted">{n}</p>)}
        </div>

        <div>
          <h4 className="mb-4 font-semibold">Results</h4>
          <dl className="space-y-5">
            {p.metrics?.map((m) => (
              <div key={m.value} className="border-t border-rule pt-4">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-accent">{m.value}</span>
                  <span className="mt-1 block text-sm text-fg/85">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          {p.caption && <p className="mt-4 text-xs text-muted">{p.caption}</p>}
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Tags tags={p.stack} />
        <ProjectLinks p={p} />
      </div>
    </article>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article id={`project-${p.id}`} className="flex flex-col rounded-2xl border border-rule p-6 sm:p-8">
      <p className="text-sm text-muted">{p.tagline}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h3>
      <p className="mt-3 text-fg/90">{p.problem}</p>
      {p.results && (
        <ul className="mt-4 space-y-1 text-sm text-fg/85">
          {p.results.map((r) => <li key={r} className="pl-4 before:-ml-4 before:mr-2 before:text-accent before:content-['✓']">{r}</li>)}
        </ul>
      )}
      <div className="mt-auto space-y-4 pt-6">
        <Tags tags={p.stack} />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <CaseStudyDialog title={p.title}>
            <Detail p={p} />
          </CaseStudyDialog>
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

function Detail({ p }: { p: Project }) {
  return (
    <div className="mt-2 space-y-6">
      <p className="text-muted">{p.tagline}</p>
      <p className="text-fg/90">{p.problem}</p>
      <div>
        <h4 className="mb-4 font-semibold">How it works</h4>
        <Pipeline steps={p.pipeline} label={`${p.title} pipeline`} />
      </div>
      {p.notes?.map((n) => <p key={n} className="text-sm text-muted">{n}</p>)}
      {p.results && (
        <div>
          <h4 className="mb-2 font-semibold">Results</h4>
          <ul className="list-disc space-y-1 pl-5 text-sm text-fg/85">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      )}
      {p.screenshots && (
        <div className="space-y-3">
          {p.screenshots.map((s) => (
            <Image key={s.src} src={s.src} alt={s.alt} width={1400} height={850} sizes="(max-width: 768px) 100vw, 46rem" className="rounded-lg border border-rule" />
          ))}
        </div>
      )}
      <Tags tags={p.stack} />
      <ProjectLinks p={p} />
    </div>
  );
}

function Small({ p }: { p: Project }) {
  const related = experience.find((e) => e.projectId === p.id);
  return (
    <article id={`project-${p.id}`} className="mt-4 grid gap-4 rounded-2xl border border-dashed border-rule p-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
      <div>
        <p className="text-sm text-muted">{p.tagline}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.title}</h3>
        {related && (
          <a href={`#exp-${related.id}`} className="mt-2 inline-block text-sm text-muted underline decoration-rule underline-offset-4 hover:text-fg">
            Related to my {related.title} role
          </a>
        )}
      </div>
      <div className="space-y-3">
        <p className="text-sm text-fg/90">{p.problem}</p>
        <Tags tags={p.stack} />
        <ProjectLinks p={p} />
      </div>
    </article>
  );
}
