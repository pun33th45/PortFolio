"use client";
import { useEffect, useRef } from "react";
import { projects } from "@/data/site";
import { Tags } from "./ui";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The project index: six numbered rows, each a link to the project's GitHub repo.
 * Hover (desktop): a cyan line sweeps across the row, the name slides right and turns cyan, the arrow turns ↗.
 * Rows fade up one after another when the list first scrolls into view (skipped under reduced motion,
 * and when the list is already on screen at load). Skills chips highlight rows via data-lit (globals.css).
 */
export default function ProjectIndex() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ol.getBoundingClientRect().top < innerHeight) return; // already visible: no entrance
    ol.dataset.reveal = "armed";
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      ol.dataset.reveal = "in";
      // Drop the stagger delays afterwards so hover and highlight respond immediately.
      setTimeout(() => (ol.dataset.reveal = "done"), 900);
    }, { threshold: 0.15 });
    io.observe(ol);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={list} className="project-index border-b border-rule">
      {projects.map((p, i) => (
        <li key={p.id} id={`project-${p.id}`} className="project-row border-t border-rule" style={{ "--i": i } as React.CSSProperties}>
          <a
            href={p.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative grid grid-cols-[2rem_minmax(0,1fr)_1.25rem] items-center gap-x-3 py-4 md:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_1.5rem] md:gap-x-6 md:py-5"
          >
            {/* The sweep: a thin cyan line drawn across the row from left to right. */}
            <span aria-hidden="true" className="row-sweep absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />

            <span className="self-start pt-1.5 font-mono text-xs text-muted md:pt-3 md:text-sm" aria-hidden="true">{num(i)}</span>

            <div className="min-w-0">
              <h3 className="row-name text-2xl font-semibold leading-tight tracking-tight transition duration-300 ease-out group-hover:translate-x-2 group-hover:text-accent group-focus-visible:translate-x-2 group-focus-visible:text-accent motion-reduce:transition-none sm:text-3xl md:text-4xl lg:text-[2.6rem]">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-muted md:text-base">{p.tagline}</p>
              {/* On small screens the result sits under the tagline; the tags are desktop only. */}
              <p className="mt-1 text-sm text-accent md:hidden">{p.proof}</p>
            </div>

            <div className="hidden min-w-0 space-y-2 md:block">
              <p className="text-accent">{p.proof}</p>
              <Tags tags={p.tags} />
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 justify-self-end text-muted transition duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:-rotate-45 group-hover:text-accent group-focus-visible:-rotate-45 group-focus-visible:text-accent motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
            <span className="sr-only"> on GitHub (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
