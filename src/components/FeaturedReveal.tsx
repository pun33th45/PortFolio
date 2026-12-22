import { projects } from "@/data/site";
import ScrollExpandJs from "./reactbits/ScrollExpand";
import { loose } from "./reactbits/loose";

const ScrollExpand = loose(ScrollExpandJs);
const featured = projects.find((p) => p.size === "featured");

/**
 * Desktop only: the featured project's demo frame opens up as you scroll from the hero into Work.
 * Hidden on small screens and under reduced motion; the same content is in the featured card below.
 */
export default function FeaturedReveal() {
  if (!featured?.media) return null;
  // Decorative duplicate of the featured card, so it is hidden from assistive tech and the tab order.
  return (
    <div className="hidden md:block md:motion-reduce:hidden" aria-hidden="true">
      <ScrollExpand
        useWindowScroll
        src={featured.media.poster}
        alt={`${featured.title} demo, first frame`}
        title={featured.title}
        scrollDistance={0.8}
        holdDistance={0.15}
        startWidth={46}
        startHeight={56}
        startRadius={24}
        endRadius={0}
        overlayScrim={0.6}
      >
        <div className="max-w-xl rounded-3xl border border-rule bg-paper/90 px-10 py-8 text-center shadow-lift backdrop-blur">
          <p className="text-lg text-muted">{featured.tagline}</p>
          <p className="mt-3 text-2xl font-semibold leading-snug text-fg">{featured.keyResult}</p>
          <a href={`#project-${featured.id}`} tabIndex={-1} className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow">
            Read the case study
          </a>
        </div>
      </ScrollExpand>
    </div>
  );
}
