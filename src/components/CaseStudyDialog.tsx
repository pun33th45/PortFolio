"use client";

export const caseStudyId = (projectId: string) => `cs-${projectId}`;

/** Opens a case study by project id. The native dialog returns focus to the opener when it closes. */
export function openCaseStudy(projectId: string) {
  (document.getElementById(caseStudyId(projectId)) as HTMLDialogElement | null)?.showModal();
}

/** A plain button that opens a case study, for use anywhere on the page. */
export function CaseStudyButton({ projectId, title, label = "Read case study" }: { projectId: string; title: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => openCaseStudy(projectId)}
      aria-haspopup="dialog"
      className="text-sm font-medium text-fg underline decoration-rule underline-offset-4 hover:decoration-accent"
    >
      {label}<span className="sr-only">: {title}</span>
    </button>
  );
}

// Native <dialog>: showModal() gives focus trapping, Esc to close and an inert background for free.
export default function CaseStudyDialog({ projectId, title, children }: { projectId: string; title: string; children: React.ReactNode }) {
  const id = caseStudyId(projectId);
  const close = (e: React.SyntheticEvent) => (e.currentTarget.closest("dialog") as HTMLDialogElement).close();

  return (
    <dialog
      id={id}
      aria-labelledby={`${id}-title`}
      onClose={(e) => e.currentTarget.querySelectorAll("video").forEach((v) => v.pause())}
      // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-[90svh] w-[min(46rem,calc(100vw-2rem))] rounded-3xl border border-rule bg-surface p-0 text-fg shadow-lift backdrop:bg-paper/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">{title}</h3>
          <button type="button" onClick={close} className="-mr-2 -mt-1 rounded-full px-3 py-1 text-muted hover:text-fg">
            Close
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
