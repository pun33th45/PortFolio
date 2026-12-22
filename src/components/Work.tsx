import Image from "next/image";
import { projects, type Project } from "@/data/site";
import CaseStudyDialog from "./CaseStudyDialog";
import ProjectIndex from "./ProjectIndex";
import { Pipeline, ProjectLinks, SectionHeading, Tags } from "./ui";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
      <SectionHeading title="Selected work" intro="Retrieval, voice, vision and test automation. Open any project for the full case study." />
      <ProjectIndex />
      {/* Case studies are server-rendered here and opened by the index rows. */}
      {projects.map((p) => (
        <CaseStudyDialog key={p.id} projectId={p.id} title={p.title}>
          <Detail p={p} />
        </CaseStudyDialog>
      ))}
    </section>
  );
}

function Metrics({ p, large = false }: { p: Project; large?: boolean }) {
  if (!p.metrics) return null;
  return (
    <div>
      <dl className="space-y-5">
        {p.metrics.map((m) => (
          <div key={m.value} className="border-t border-rule pt-4">
            <dt className="sr-only">{m.label}</dt>
            <dd>
              <span className={`block font-semibold tracking-tight text-accent ${large ? "text-5xl" : "text-3xl"}`}>{m.value}</span>
              <span className="mt-1 block text-sm text-fg/85">{m.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      {p.caption && <p className="mt-4 text-xs text-muted">{p.caption}</p>}
    </div>
  );
}

/** The expanded view: everything, including the architecture diagram. */
function Detail({ p }: { p: Project }) {
  return (
    <div className="mt-2 space-y-8">
      <p className="text-muted">{p.tagline}</p>
      <p className="text-lg text-fg/90">{p.problem}</p>

      {p.media && (
        <figure>
          <video controls preload="none" playsInline poster={p.media.poster} width={1280} height={720} className="w-full rounded-lg border border-rule bg-paper">
            <source src={p.media.src} type="video/mp4" />
          </video>
          <figcaption className="mt-2 text-xs text-muted">
            {p.media.caption}{" "}
            {p.links.video && <a href={p.links.video} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg">Video not playing? Watch it on GitHub.</a>}
          </figcaption>
        </figure>
      )}

      {p.metrics && (
        <div>
          <h4 className="mb-2 font-semibold">Retrieval and answer results</h4>
          <Metrics p={p} large />
        </div>
      )}

      <div>
        <h4 className="mb-4 font-semibold">How it works</h4>
        <Pipeline steps={p.pipeline} label={`${p.title} pipeline`} />
        {p.notes?.map((n) => <p key={n} className="mt-4 text-sm text-muted">{n}</p>)}
      </div>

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

      <div className="space-y-3 border-t border-rule pt-6">
        <Tags tags={p.stack} />
        <ProjectLinks p={p} />
      </div>
    </div>
  );
}
