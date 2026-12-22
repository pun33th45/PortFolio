"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/site";
import { CaseStudyButton, openCaseStudy } from "./CaseStudyDialog";
import { Tags } from "./ui";

const num = (i: number) => String(i + 1).padStart(2, "0");
const PREVIEW_W = 320; // px, 16:10
const PREVIEW_H = 200;

/** Stand-in preview for projects without a clean screenshot yet: the number, name and first pipeline steps. */
function Tile({ p, i }: { p: Project; i: number }) {
  return (
    <div className="flex h-full flex-col justify-between bg-surface p-5">
      <span className="font-mono text-xs text-accent">{num(i)}</span>
      <div>
        <p className="text-xl font-semibold tracking-tight text-fg">{p.title}</p>
        <ol className="mt-2 space-y-0.5 font-mono text-[11px] leading-snug text-muted">
          {p.pipeline.slice(0, 3).map((s) => <li key={s} className="truncate">→ {s}</li>)}
        </ol>
      </div>
    </div>
  );
}

/**
 * The project index: six numbered rows.
 * Hover-capable desktop: a click opens the case study, and a 16:10 preview follows the cursor.
 * Touch / small screens: a tap expands the row in place (result, tags, case study and GitHub links).
 */
export default function ProjectIndex() {
  const [desktop, setDesktop] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState(-1);
  const [armed, setArmed] = useState(false); // previews load on the first hover, not with the page
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const follow = (e: React.PointerEvent) => {
    const el = preview.current;
    if (!el) return;
    // Below-right of the cursor, so the hovered row itself stays readable;
    // flips left near the right edge and above near the bottom of the window.
    const x = e.clientX + 24 + PREVIEW_W > innerWidth - 8 ? e.clientX - 24 - PREVIEW_W : e.clientX + 24;
    const y = e.clientY + 36 + PREVIEW_H > innerHeight - 8 ? e.clientY - 36 - PREVIEW_H : e.clientY + 36;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <>
      <ol className="border-b border-rule" onPointerMove={desktop ? follow : undefined} onPointerLeave={() => setHovered(-1)}>
        {projects.map((p, i) => {
          const expanded = !desktop && open === p.id;
          const panel = `project-${p.id}-more`;
          return (
            <li
              key={p.id}
              id={`project-${p.id}`}
              className="group relative border-t border-rule has-[button:focus-visible]:outline has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-accent"
              onPointerEnter={() => {
                if (!desktop) return;
                setArmed(true);
                setHovered(i);
              }}
            >
              <div className="grid grid-cols-[2rem_minmax(0,1fr)_1.25rem] items-center gap-x-3 py-4 md:grid-cols-[3rem_minmax(0,1.7fr)_minmax(0,1fr)_1.5rem] md:gap-x-6 md:py-5">
                <span className="self-start pt-2 font-mono text-xs text-muted md:pt-3 md:text-sm" aria-hidden="true">{num(i)}</span>

                <div className="min-w-0 transition-transform duration-300 ease-out group-hover:translate-x-2 group-has-[button:focus-visible]:translate-x-2 motion-reduce:transition-none">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent group-has-[button:focus-visible]:text-accent sm:text-3xl md:text-4xl lg:text-[2.6rem]">
                    <button
                      type="button"
                      onClick={() => (desktop ? openCaseStudy(p.id) : setOpen(expanded ? null : p.id))}
                      aria-haspopup={desktop ? "dialog" : undefined}
                      aria-expanded={desktop ? undefined : expanded}
                      aria-controls={desktop ? undefined : panel}
                      // Stretched over the whole row, so the row is one big target.
                      className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      {p.title}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted md:text-base">{p.tagline}</p>
                </div>

                <div className="hidden min-w-0 space-y-2 transition-transform duration-300 ease-out group-hover:translate-x-2 motion-reduce:transition-none md:block">
                  <p className="text-accent">{p.proof}</p>
                  <Tags tags={p.tags} />
                </div>

                <span aria-hidden="true" className="text-xl text-muted transition duration-300 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none">
                  <span className="hidden md:inline">→</span>
                  <span className={`inline-block transition-transform md:hidden ${expanded ? "rotate-45" : ""}`}>+</span>
                </span>
              </div>

              {!desktop && (
                <div
                  id={panel}
                  className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  // React 18 drops a boolean inert; the empty-string attribute works.
                  {...({ inert: expanded ? undefined : "" } as object)}
                >
                  <div className="overflow-hidden">
                    {/* Above the row's stretched button, so these links get the taps. */}
                    <div className="relative z-10 space-y-3 pb-5 pl-[2.75rem] md:pl-[4.5rem]">
                      <p className="text-accent">{p.proof}</p>
                      <Tags tags={p.tags} />
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <CaseStudyButton projectId={p.id} title={p.title} label={p.media ? "Read case study and watch demo" : undefined} />
                        <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="text-sm text-accent underline-offset-4 hover:underline">
                          GitHub<span className="sr-only"> for {p.title} (opens in a new tab)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {desktop && (
        <div
          ref={preview}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 transition-opacity duration-200"
          style={{ width: PREVIEW_W, height: PREVIEW_H, opacity: hovered >= 0 ? 1 : 0 }}
        >
          <div className="relative h-full overflow-hidden rounded-2xl border border-rule shadow-lift">
            {armed &&
              projects.map((p, i) => (
                <div key={p.id} className={`absolute inset-0 transition-opacity duration-200 ${hovered === i ? "opacity-100" : "opacity-0"}`}>
                  {p.preview ? <Image src={p.preview} alt="" fill sizes={`${PREVIEW_W}px`} className="object-cover" /> : <Tile p={p} i={i} />}
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
