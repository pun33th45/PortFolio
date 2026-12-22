// The chat's knowledge base: chunks generated from src/data/site.ts, so the chat can only
// know what the site says. Retrieval is BM25 keyword scoring, in-process.
// ponytail: ~10 chunks, so no embeddings or vector DB. Swap in embeddings if content grows past a few hundred chunks.
import { certifications, experience, languages, profile, projects, socials, stack } from "@/data/site";

export interface Chunk {
  id: string;
  title: string;
  href: string; // where on the site this came from; the only links the chat may use
  text: string;
}

export const chunks: Chunk[] = [
  {
    id: "profile",
    title: "About and availability",
    href: "#top",
    text: [
      `${profile.name}, ${profile.role}, based in ${profile.location}.`,
      profile.positioning,
      `Availability: ${profile.availability}.`,
      `Contact: email ${profile.email}. ${socials.map((s) => `${s.label}: ${s.href}`).join(". ")}. Resume: ${profile.resume}.`,
    ].join("\n"),
  },
  {
    id: "education",
    title: "Education",
    href: "#experience",
    text: `Education: ${profile.education}. ${profile.capstone}.`,
  },
  ...experience.map((e) => ({
    id: `exp-${e.id}`,
    title: `${e.title} at ${e.org}`,
    href: `#exp-${e.id}`,
    text: `Work experience: ${e.title} at ${e.org} (${e.when}). ${e.line}`,
  })),
  {
    id: "certifications",
    title: "Certifications",
    href: "#experience",
    text: `Certifications: ${certifications.map((c) => `${c.title} (${c.issuer})`).join("; ")}.`,
  },
  {
    id: "skills",
    title: "Skills and tools",
    href: "#skills",
    text: `Skills. Languages: ${languages.join(", ")}. ${stack.map((s) => `${s.layer}: ${s.tools.join(", ")}`).join(". ")}.`,
  },
  ...projects.map((p) => ({
    id: `project-${p.id}`,
    title: p.title,
    href: `#project-${p.id}`,
    text: [
      `Project: ${p.title}, ${p.tagline}.`,
      `Problem: ${p.problem}`,
      `How it works: ${p.pipeline.join(" -> ")}.`,
      ...(p.notes ?? []),
      p.metrics && `Results: ${p.metrics.map((m) => `${m.value} ${m.label}`).join("; ")}. ${p.caption ?? ""}`,
      p.results && `Results: ${p.results.join("; ")}.`,
      `Key result: ${p.proof}.`,
      `Stack: ${p.stack.join(", ")}.`,
      `Links: ${Object.values(p.links).filter(Boolean).join(", ")}.`,
    ].filter(Boolean).join("\n"),
  })),
];

const STOP = new Set("a an and are as at be by did do does for from has have he his how i in is it its me of on or tell that the this to was what when where which who why with you your about puneeth".split(" "));
// Crude suffix stemming so "worked"/"works" match "work" and "projects" matches "project".
const stem = (t: string) => (t.length > 4 ? t.replace(/(ing|ed|es|s)$/, "") : t);
const tokenize = (s: string) => s.toLowerCase().split(/[^a-z0-9@.]+/).filter((t) => t.length > 1 && !STOP.has(t)).map(stem);

const docs = chunks.map((c) => tokenize(`${c.title} ${c.text}`));
const avgLen = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const df = new Map<string, number>();
docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));

/** BM25 (k1 = 1.2, b = 0.75). The profile chunk is always included so availability/contact are never missed. */
export function retrieve(query: string, k = 4): Chunk[] {
  const q = tokenize(query);
  const scored = docs.map((d, i) => {
    let score = 0;
    for (const t of q) {
      const tf = d.filter((x) => x === t).length;
      if (!tf) continue;
      const idf = Math.log(1 + (docs.length - df.get(t)! + 0.5) / (df.get(t)! + 0.5));
      score += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + (0.75 * d.length) / avgLen));
    }
    return { chunk: chunks[i], score };
  });
  const top = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, k).map((s) => s.chunk);
  return [chunks[0], ...top.filter((c) => c.id !== "profile")];
}
