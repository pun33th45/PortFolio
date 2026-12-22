"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { areas, projects } from "@/data/site";
import { theme } from "@/data/themes";
import { loose } from "./reactbits/loose";

// Loaded after hydration so motion stays out of the first-load JS; the wrapper reserves its height.
const JellyRadio = loose(dynamic(() => import("./reactbits/JellyRadio"), { ssr: false }));

const ALL = "All";

/** Filters the project cards by their data-area attribute. */
export default function WorkFilter() {
  const [shown, setShown] = useState<number | null>(null);

  const filter = (area: unknown) => {
    let n = 0;
    document.querySelectorAll<HTMLElement>("#work [data-area]").forEach((el) => {
      el.hidden = area !== ALL && el.dataset.area !== area;
      if (!el.hidden) n++;
    });
    setShown(n);
  };

  // Only areas that have a project, so no option ever shows an empty list.
  const items = [ALL, ...areas.filter((a) => projects.some((p) => p.area === a))];

  return (
    <div className="-mx-5 mb-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div className="min-h-[3.5rem] w-max">
        <JellyRadio
          items={items}
          defaultValue={ALL}
          onChange={filter}
          ariaLabel="Filter projects by area"
          chipColor={theme.surface}
          activeColor={theme.accent}
          textColor={theme.fg}
          activeTextColor={theme.onAccent}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {shown !== null && `${shown} ${shown === 1 ? "project" : "projects"} shown`}
      </p>
    </div>
  );
}
