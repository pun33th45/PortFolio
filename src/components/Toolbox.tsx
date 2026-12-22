"use client";
import { useState } from "react";
import { projects, toolbox } from "@/data/site";
import { theme } from "@/data/themes";
import BranchedMenuJs from "./reactbits/BranchedMenu";
import { loose } from "./reactbits/loose";

const BranchedMenu = loose(BranchedMenuJs);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Projects whose stack names this skill as a whole word ("Java" matches "Java 17", not "JavaScript"). */
function usedIn(skill: string) {
  // "Claude, Gemini and Groq APIs" is three skills in one entry.
  const terms = skill.replace(/ APIs?$/, "").split(/, | and /);
  const re = new RegExp(`(^|[^\\w])(${terms.map(escape).join("|")})(?![\\w])`, "i");
  return projects.filter((p) => p.stack.some((s) => re.test(s)));
}

const items = toolbox.map((t) => ({ label: t.group, children: t.items.map((i) => ({ value: i, label: i })) }));

export default function Toolbox() {
  const [skill, setSkill] = useState(toolbox[0].items[0]);
  const used = usedIn(skill);

  return (
    <div className="mt-4 grid gap-6 sm:grid-cols-[15rem_1fr]">
      <BranchedMenu
        items={items}
        defaultOpen={[0]}
        defaultActive={skill}
        onSelect={(value: string) => setSkill(value)}
        color={theme.fg}
        accentColor={theme.accent}
        lineColor="rgb(255 255 255 / 0.14)"
        width={240}
      />
      <div aria-live="polite" className="text-sm sm:pt-2">
        <p className="font-medium text-fg">{skill}</p>
        {used.length ? (
          <ul className="mt-2 space-y-1">
            {used.map((p) => (
              <li key={p.id}>
                <a href={`#project-${p.id}`} className="text-fg/85 underline decoration-rule underline-offset-4 hover:text-fg">
                  {p.title}
                </a>
                <span className="text-muted"> ({p.tagline})</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted">Not part of a project listed here.</p>
        )}
      </div>
    </div>
  );
}
