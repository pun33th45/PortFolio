import { Linkedin, Mail } from "lucide-react";
import { profile, socials } from "@/data/site";
import MagnetJs from "./reactbits/Magnet";
import { loose } from "./reactbits/loose";
import HeroArt from "./HeroArt";
import HeroName from "./HeroName";

const Magnet = loose(MagnetJs);
// A small pull: the buttons drift at most 8px toward the pointer (off for touch and reduced motion).
const pull = { padding: 40, magnetStrength: 5, maxOffset: 8 };

// GitHub is a button next to "View work"; LinkedIn and Email are smaller pills right below.
const github = socials.find((s) => s.label === "GitHub")!;
const linkedin = socials.find((s) => s.label === "LinkedIn")!;
const pill = "flex items-center gap-2 rounded-full border border-rule bg-paper/70 px-4 py-2 text-sm text-fg/85 transition hover:border-accent hover:text-accent";

/** Sets profile.positioningAccent (a word or phrase) in Instrument Serif italic. */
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
    // #hero-sky must stay outside the isolated wrapper: during the intro it rises above the loading screen
    // (globals.css), which a stacking context would prevent. Earlier in the DOM, so the hero paints over it after.
    <div className="relative">
      <div id="hero-sky" aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]" />
      <div className="relative isolate overflow-hidden">
        <div className="aura" aria-hidden="true"><span /></div>
        <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-page flex-col justify-center px-5 pb-12 pt-20 sm:px-8">
          <HeroArt className="hero-rest pointer-events-none absolute right-0 top-1/2 -z-10 aspect-square w-[85%] max-w-[560px] -translate-y-1/2 opacity-25 lg:right-8 lg:w-[45%] lg:opacity-100" style={d(200)} />

          <p className="hero-rest flex w-fit items-center gap-2 rounded-full border border-rule bg-paper/70 px-3 py-1 text-sm text-muted shadow-soft" style={d(0)}>
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </p>

          <HeroName name={profile.name} className="mt-6 whitespace-nowrap text-[clamp(3rem,15vw,3.75rem)] font-semibold leading-[0.95] tracking-tight sm:text-8xl" />

          <p className="hero-rest mt-6 max-w-xl text-xl leading-snug text-fg/90 sm:text-2xl" style={d(60)}><Positioning /></p>
          <p className="hero-rest mt-3 max-w-xl text-muted" style={d(120)}>
            {profile.current} in {profile.location}. {profile.education}.
          </p>

          <div className="hero-rest mt-8 flex flex-wrap gap-3" style={d(180)}>
            <Magnet {...pull}>
              <a href="#work" className="block rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow">
                View work
              </a>
            </Magnet>
            <Magnet {...pull}>
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-accent/50 bg-paper/60 px-6 py-3 font-medium transition hover:border-accent hover:shadow-glow"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                </svg>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Magnet>
          </div>

          <div className="hero-rest mt-3 flex flex-wrap gap-3" style={d(240)}>
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={pill}>
              <Linkedin aria-hidden="true" size={16} />
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${profile.email}`} className={pill}>
              <Mail aria-hidden="true" size={16} />
              Email
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
