import { profile, socials } from "@/data/site";
import MagnetJs from "./reactbits/Magnet";
import { loose } from "./reactbits/loose";
import StaticNetwork from "./StaticNetwork";

const Magnet = loose(MagnetJs);
// A small pull: the buttons drift at most 8px toward the pointer (off for touch and reduced motion).
const pull = { padding: 40, magnetStrength: 5, maxOffset: 8 };

/** Sets profile.positioningAccent (one word) in Instrument Serif italic. */
function Positioning() {
  const [before, after] = profile.positioning.split(profile.positioningAccent);
  if (after === undefined) return <>{profile.positioning}</>;
  return (
    <>
      {before}
      <em className="font-serif text-[1.15em] font-normal tracking-normal">{profile.positioningAccent}</em>
      {after}
    </>
  );
}

// `hero-rest` items fade up after the intro (see globals.css); --d staggers them.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="aura" aria-hidden="true"><span /></div>
      <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-page flex-col justify-center px-5 pb-12 pt-20 sm:px-8">
        <StaticNetwork className="hero-rest pointer-events-none absolute right-0 top-1/2 -z-10 w-[85%] max-w-[560px] -translate-y-1/2 opacity-25 lg:right-8 lg:w-[45%] lg:opacity-100" style={d(200)} />

        <p className="hero-rest flex w-fit items-center gap-2 rounded-full border border-rule bg-paper/70 px-3 py-1 text-sm text-muted shadow-soft" style={d(0)}>
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {profile.availability}
        </p>

        <h1 id="hero-name" className="mt-6 whitespace-nowrap text-[clamp(3rem,15vw,3.75rem)] font-semibold leading-[0.95] tracking-tight sm:text-8xl">
          {profile.name}
        </h1>

        <p className="hero-rest mt-6 max-w-xl text-xl leading-snug text-fg/90 sm:text-2xl" style={d(60)}><Positioning /></p>
        <p className="hero-rest mt-3 max-w-xl text-muted" style={d(120)}>
          {profile.role} in {profile.location}. {profile.education}.
        </p>

        <div className="hero-rest mt-8 flex flex-wrap gap-3" style={d(180)}>
          <Magnet {...pull}>
            <a href="#work" className="block rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow">
              View work
            </a>
          </Magnet>
          <Magnet {...pull}>
            <a href={profile.resume} className="block rounded-full border border-rule bg-paper/60 px-6 py-3 font-medium transition hover:border-fg/50">
              Resume (PDF)
            </a>
          </Magnet>
        </div>

        <ul className="hero-rest mt-8 flex gap-6 text-sm text-muted" style={d(240)}>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{s.label}</a>
            </li>
          ))}
          <li><a href={`mailto:${profile.email}`} className="hover:text-fg">Email</a></li>
        </ul>
      </section>
    </div>
  );
}
