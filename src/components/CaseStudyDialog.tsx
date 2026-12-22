"use client";
import { useRef } from "react";

// Native <dialog>: showModal() gives focus trapping, Esc to close and an inert background for free.
export default function CaseStudyDialog({ title, label = "Read case study", children }: { title: string; label?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = `cs-${title.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <>
      <button
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        className="text-sm font-medium text-fg underline decoration-rule underline-offset-4 hover:decoration-accent"
      >
        {label}<span className="sr-only">: {title}</span>
      </button>
      <dialog
        ref={ref}
        aria-labelledby={id}
        onClose={() => ref.current?.querySelectorAll("video").forEach((v) => v.pause())}
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto max-h-[90svh] w-[min(46rem,calc(100vw-2rem))] rounded-3xl border border-rule bg-surface p-0 shadow-lift text-fg backdrop:bg-paper/80 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id={id} className="text-2xl font-semibold tracking-tight">{title}</h3>
            <button
              onClick={() => ref.current?.close()}
              className="-mr-2 -mt-1 rounded-full px-3 py-1 text-muted hover:text-fg"
            >
              Close
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
