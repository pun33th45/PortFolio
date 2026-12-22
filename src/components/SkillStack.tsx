"use client";
import SourceStackJs from "./reactbits/SourceStack";
import { loose } from "./reactbits/loose";
import { skillInfo } from "@/data/skillInfo";
import { theme } from "@/data/themes";
import type { Project } from "@/data/site";

const SourceStack = loose(SourceStackJs);

type Use = { p: Project; n: string };

/**
 * React Bits SourceStack for one skill: what the tool is (linked to its site), then each project that uses it
 * (linked to the repo). Loaded only when a chip is clicked or tapped, so motion and the icons stay off the first load.
 */
export default function SkillStack({ skill, uses, logo, onClose }: { skill: string; uses: Use[]; logo?: string; onClose: () => void }) {
  const info = skillInfo[skill];
  const names = uses.map(({ p, n }) => `${n} ${p.title}`);
  const sources = [
    {
      publisher: skill,
      title: info?.what ?? skill,
      href: info?.href ?? "#skills",
      excerpt: names.length ? `Used in ${names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]}.` : "Part of my toolkit outside these six projects.",
      color: "#0b2f38",
      icon: logo ? (
        <svg width="56%" viewBox="0 0 24 24" fill={theme.accent} aria-hidden="true"><path d={logo} /></svg>
      ) : (
        <span style={{ color: theme.accent }}>{skill[0]}</span>
      ),
    },
    ...uses.map(({ p, n }) => ({
      publisher: `${n} ${p.title}`,
      title: p.tagline,
      href: p.links.github,
      excerpt: p.proof,
      color: "#164e63",
      icon: <span style={{ fontSize: 11, fontFamily: "var(--font-mono, monospace)" }}>{n}</span>,
    })),
  ];

  return (
    <SourceStack
      sources={sources}
      defaultOpen
      label={sources.length === 1 ? "link" : "links"}
      width={380}
      surfaceColor={theme.surface}
      color={theme.fg}
      onOpenChange={(open: boolean) => !open && onClose()}
      style={{ justifyContent: "flex-start", colorScheme: "dark" }}
    />
  );
}
