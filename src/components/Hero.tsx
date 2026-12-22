import { profile, socials } from "@/data/site";
import StaticNetwork from "./StaticNetwork";

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-page flex-col justify-center px-5 pb-12 pt-20 sm:px-8">
      <StaticNetwork className="pointer-events-none absolute right-0 top-1/2 -z-10 w-[85%] max-w-[560px] -translate-y-1/2 opacity-20 lg:right-8 lg:w-[45%] lg:opacity-100" />

      <p className="flex w-fit items-center gap-2 rounded-full border border-rule bg-surface/70 px-3 py-1 text-sm text-muted">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        {profile.availability}
      </p>

      <h1 className="mt-6 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">{profile.name}</h1>

      <p className="mt-6 max-w-xl text-xl leading-snug text-fg/90 sm:text-2xl">{profile.positioning}</p>
      <p className="mt-3 max-w-xl text-muted">
        {profile.role} in {profile.location}. {profile.education}.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#work" className="rounded-full bg-accent px-6 py-3 font-medium text-ink transition hover:bg-fg">
          View work
        </a>
        <a href={profile.resume} className="rounded-full border border-rule px-6 py-3 font-medium transition hover:border-fg/50">
          Resume (PDF)
        </a>
      </div>

      <ul className="mt-8 flex gap-6 text-sm text-muted">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{s.label}</a>
          </li>
        ))}
        <li><a href={`mailto:${profile.email}`} className="hover:text-fg">Email</a></li>
      </ul>
    </section>
  );
}
