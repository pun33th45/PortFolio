import { certifications, experience, profile, projects, toolbox } from "@/data/site";
import { SectionHeading } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-page px-5 py-20 sm:px-8">
      <SectionHeading title="Experience" />

      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <ol className="relative border-l border-rule">
          {experience.map((e) => (
            <li key={e.id} id={`exp-${e.id}`} className="relative pb-8 pl-6 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-accent bg-paper" aria-hidden="true" />
              <p className="font-mono text-xs text-muted">{e.when}</p>
              <h3 className="mt-1 font-semibold">
                {e.title} <span className="font-normal text-muted">at {e.org}</span>
              </h3>
              <p className="mt-1 text-fg/85">{e.line}</p>
              {e.projectId && (
                <a href={`#project-${e.projectId}`} className="mt-1 inline-block text-sm text-muted underline decoration-rule underline-offset-4 hover:text-fg">
                  Related project: {projects.find((p) => p.id === e.projectId)?.title}
                </a>
              )}
            </li>
          ))}
        </ol>

        <div className="space-y-8">
          <div>
            <h3 className="font-semibold">Education</h3>
            <p className="mt-1 text-fg/85">{profile.education}</p>
            <p className="mt-1 text-sm text-muted">{profile.capstone}</p>
          </div>
          <div>
            <h3 className="font-semibold">Certifications</h3>
            <ul className="mt-1 space-y-1 text-fg/85">
              {certifications.map((c) => (
                <li key={c.title}>{c.title} <span className="text-muted">({c.issuer})</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14 border-t border-rule pt-8">
        <h3 className="font-semibold">Toolbox</h3>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {toolbox.map((t) => (
            <div key={t.group}>
              <dt className="font-mono text-xs text-muted">{t.group}</dt>
              <dd className="mt-1 text-sm text-fg/85">{t.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
