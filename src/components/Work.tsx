import Image from "next/image";
import { experience, projects, type Project } from "@/data/site";
import { theme } from "@/data/themes";
import CaseStudyDialog from "./CaseStudyDialog";
import SpotlightCardJs from "./reactbits/SpotlightCard";
import { loose } from "./reactbits/loose";
import WorkFilter from "./WorkFilter";
import { Pipeline, ProjectLinks, SectionHeading, Tags } from "./ui";

const SpotlightCard = loose(SpotlightCardJs);

/** Card props for the dark theme: cyan light, the site's surface, 1px rule border and inner highlight. */
const spotlight = (p: Project) => ({
  as: "article",
  id: `project-${p.id}`,
  "data-area": p.area,
  spotlightColor: theme.accent,
  intensity: 0.12,
  borderGlow: 0.5,
  style: {
    "--spotlight-card-surface": "rgb(var(--c-surface))",
    "--spotlight-card-border": "var(--rule)",
    "--spotlight-card-shadow": "inset 0 1px 0 rgb(255 255 255 / 0.04)",
  },
});

// Mobile shows only title, tagline and key result per card; everything else is behind "Read case study".
const DESKTOP_ONLY = "hidden md:block";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-page px-5 py-20 sm:px-8">
      <SectionHeading title="Selected work" intro="Retrieval systems, an AI voice agent, computer vision and test automation, each with the evidence behind it." />
      <WorkFilter />
      {projects.filter((p) => p.size === "featured").map((p) => <Featured key={p.id} p={p} />)}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {projects.filter((p) => p.size === "standard").map((p) => <Card key={p.id} p={p} />)}
      </div>
      {projects.filter((p) => p.size === "small").map((p) => <Small key={p.id} p={p} />)}
    </section>
  );
}

function KeyResult({ p }: { p: Project }) {
  return <p className="mt-3 text-sm text-fg/90 md:hidden">{p.keyResult}</p>;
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

function Featured({ p }: { p: Project }) {
  return (
    <SpotlightCard {...spotlight(p)} className="p-6 sm:p-10">
      <p className="text-muted">{p.tagline}</p>
      <h3 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h3>
      <KeyResult p={p} />
      <p className={`mt-4 max-w-2xl text-lg text-fg/90 ${DESKTOP_ONLY}`}>{p.problem}</p>

      <div className="mt-10 hidden gap-10 md:grid lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h4 className="mb-4 font-semibold">How it works</h4>
          <Pipeline steps={p.pipeline} label={`${p.title} pipeline`} />
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Results</h4>
          <Metrics p={p} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-rule pt-6 md:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <div className={DESKTOP_ONLY}><Tags tags={p.stack} /></div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <CaseStudyDialog title={p.title} label={p.media ? "Read case study and watch demo" : undefined}>
            <Detail p={p} />
          </CaseStudyDialog>
          <div className={DESKTOP_ONLY}><ProjectLinks p={p} /></div>
        </div>
      </div>
    </SpotlightCard>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <SpotlightCard {...spotlight(p)} className="flex flex-col p-6 sm:p-8">
      <p className="text-sm text-muted">{p.tagline}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h3>
      <KeyResult p={p} />
      <p className={`mt-3 text-fg/90 ${DESKTOP_ONLY}`}>{p.problem}</p>
      {p.results && (
        <ul className={`mt-4 space-y-1 text-sm text-fg/85 ${DESKTOP_ONLY}`}>
          {p.results.map((r) => <li key={r} className="pl-4 before:-ml-4 before:mr-2 before:text-accent before:content-['✓']">{r}</li>)}
        </ul>
      )}
      <div className="mt-auto space-y-4 pt-5 md:pt-6">
        <div className={DESKTOP_ONLY}><Tags tags={p.stack} /></div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <CaseStudyDialog title={p.title}><Detail p={p} /></CaseStudyDialog>
          <div className={DESKTOP_ONLY}><ProjectLinks p={p} /></div>
        </div>
      </div>
    </SpotlightCard>
  );
}

function Small({ p }: { p: Project }) {
  const related = experience.find((e) => e.projectId === p.id);
  return (
    <article id={`project-${p.id}`} data-area={p.area} className="mt-4 grid gap-x-10 rounded-3xl border border-dashed border-rule p-6 md:grid-cols-[1fr_1.6fr]">
      <div>
        <p className="text-sm text-muted">{p.tagline}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.title}</h3>
        <KeyResult p={p} />
        {related && (
          <a href={`#exp-${related.id}`} className="mt-2 inline-block text-sm text-muted underline decoration-rule underline-offset-4 hover:text-fg">
            Related to my {related.title} role
          </a>
        )}
      </div>
      <div className="mt-4 space-y-3 md:mt-0">
        <p className={`text-sm text-fg/90 ${DESKTOP_ONLY}`}>{p.problem}</p>
        <div className={DESKTOP_ONLY}><Tags tags={p.stack} /></div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <CaseStudyDialog title={p.title}><Detail p={p} /></CaseStudyDialog>
          <div className={DESKTOP_ONLY}><ProjectLinks p={p} /></div>
        </div>
      </div>
    </article>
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
