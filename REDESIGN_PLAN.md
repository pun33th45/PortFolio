# Redesign Plan

## Current state (as found)

- **Stack:** Next.js 15 (App Router), TypeScript, Tailwind 3.4, Framer Motion, three.js + R3F + drei, tsParticles, react-type-animation, lucide-react.
- **Content:** hard-coded inside components (22 projects in `Projects.tsx`, a duplicate subset in `OrbitProjects.tsx`, experience and certs in `Experience.tsx`, socials repeated in Hero, Contact and `/card`).
- **Deploy:** README says Vercel, but `package.json` has a `gh-pages -d out` script and `next.config.js` has no static export. GitHub Pages can't run a serverless chat route, so **this plan assumes Vercel**.
- **Not a git repo yet.** Plan: `git init`, commit the current state on `main`, then branch `redesign`.
- **Leftovers:** `patch_v4.py`, `patch_improvements.py`, `rebuild_v3.py`, `rebuild_final.py`, `upgrade_v2.py` (old generator scripts). Unused components: `CursorGlow`, `CursorTrail`, `EngineeringMind`, `GitHubStats`, `OrbitProjects`, `MagneticButton`.

### Current page, top to bottom (from `page.tsx`)
MatrixRain bg · LoadingScreen · ScrollProgress (top) · VerticalScrollProgress (side dot rail) · PremiumCursor · ParticleNetwork bg · Navigation ·
**Hero** (typewriter, Globe3D particle sphere, 2 code-snippet cards, 22+/20+ count stats) · divider ·
**About** (4 cards + stat row) · divider · **AIFocus** ("How I Think About AI" cards) · divider ·
**Projects** (22 equal cards, category filter) · divider · **Skills** (tile grid with counters) · divider ·
**Experience** (Terabeam internship ×2 roles, achievements, 3 certs) · divider · **Contact** · divider · **Quote**.

Separate route: `/card` (digital business card). **Kept untouched** unless you say otherwise.

## Target page

| # | Section | Built from |
|---|---|---|
| 1 | **Hero**: name, one-line positioning, availability badge, View work / Resume, socials, neural-net canvas | Hero (rewritten) |
| 2 | **Selected Work**: 5 case-study cards, 1 featured + expandable modal with architecture diagram | Projects (top 5) |
| 3 | **Experience**: compact timeline + certs + one "Toolbox" row | Experience + Skills (compressed) |
| 4 | **Archive**: remaining projects in a filterable table, collapsed | Projects (the rest) |
| 5 | **Contact** + footer | Contact |
| — | Global: one top nav with ⌘K hint, command palette + terminal mode, "Ask my portfolio" chat | new |

Target height is about 4–5 desktop screens, down from roughly 12+ (I'll measure before and after once it runs).

## Delete
- MatrixRain, ParticleNetwork, LoadingScreen, PremiumCursor, ScrollProgress, VerticalScrollProgress (side rail), SectionDivider, Quote
- About + AIFocus (they duplicate each other; one positioning line goes into the hero)
- Skills grid and its counters (replaced by project tags and the Toolbox row)
- Globe3D, the typewriter, the code-snippet cards, and the 22+/20+ stats (no outcome stats exist yet, so none are shown)
- Unused components and the `.py` patch scripts listed above
- Deps: `three`, `@react-three/fiber`, `@react-three/drei`, `@tsparticles/*`, `react-type-animation`, `clsx`, `tailwind-merge`
- `gh-pages` dep + `deploy` script: **removed only after the Vercel deploy is confirmed working** (your call)

## Merge
- **AI-Based Code Editor + CodePilotAI** become one archive entry, "CodePilotAI", with both repos linked. TODO(puneeth): confirm they really are the same project.
- **Network Performance Tester + iPerf Web Tool + Channel Connectivity Tester**: kept separate unless you say merge. They look related but are different repos.
- **ParkMate + Park Matrix**: kept separate. Park Matrix is a data-analysis project.

## Selected Work (proposed 5)
1. **ParkMate**, featured (capstone; Kotlin/Compose, Supabase, Gemini, scoring algorithm, QR, Cashfree)
2. **ML Translator**: Seq2Seq + Bahdanau attention
3. **RAG Developer Assistant**
4. **AI Resume Analyzer**
5. **Autonomous Vehicle Obstacle Detection (YOLOv8)**, swapped in for U-Net because it has a **live HuggingFace demo**, which beats a repo link. U-Net moves to the archive. *Say if you'd rather keep U-Net.*

Each card shows problem → approach → result → stack → links. Every result or metric starts as `TODO(puneeth)`.

## Add (and how, kept lean)
- **`src/data/site.ts`**: the single content file (profile, availability string, socials, projects, experience, certs, toolbox). Components only render it. The chat's knowledge base is generated from this same file, so the two can't drift.
- **Ask-my-portfolio chat**
  - `app/api/chat/route.ts`, Node runtime, `@anthropic-ai/sdk`, streaming, model `claude-haiku-5-5` (cheap and fast; switchable by env var).
  - Retrieval: chunk `site.ts` plus a `knowledge.md` (resume text), score chunks with BM25-style keyword matching in-process, and send the top-k chunks as context. The model must cite project ids, which render as chips. A corpus this small needs no vector DB or embeddings API. The "how this works" panel says that honestly.
  - Limits: hard max message length (500 chars) and history length, per-IP rate limit (e.g. 10/min), plus a **daily request cap** (`CHAT_DAILY_CAP`). Ceiling: in-memory counters are per serverless instance; swap to Upstash if it gets abused.
  - Model ID comes from `CHAT_MODEL` env var (default `claude-haiku-5-5`), never hardcoded in code paths.
  - With no key or an API error, the panel shows a friendly fallback message plus the email.
  - Lazy-loaded: the chat bundle loads only after the button is clicked.
- **Neural-net hero**: plain Canvas 2D (no three.js). Layers of nodes, signal propagates toward the cursor, click runs an animated forward pass. Pauses via IntersectionObserver and `visibilitychange`. A static SVG frame is shown on mobile, with `prefers-reduced-motion`, or when `navigator.hardwareConcurrency <= 4`. Dynamically imported.
- **Command palette + terminal mode**: native `<dialog>` with focus trap, a fuzzy filter over sections, projects and actions. Terminal mode accepts `help`, `projects`, `whoami`, `contact`, `clear`, `exit`. No `cmdk` dependency.
- **Motion**: Framer Motion stays for the modal, layout transitions and stagger (already installed). Section reveals use IntersectionObserver + CSS. Featured architecture diagram is an SVG with `stroke-dashoffset` tied to scroll. Magnetic CTA, card spotlight via CSS vars, copy toast. All of it is disabled under reduced motion.
- **SEO**: `next/font` (Space Grotesk + JetBrains Mono, self-hosted), metadata, `app/opengraph-image.tsx` (next/og), `app/icon.svg`, `app/sitemap.ts`, `app/robots.ts`, JSON-LD Person in layout.
- **Layout fixes**: `scroll-margin-top` on sections, no empty gap after the hero, one nav with an animated active state.

## Design
Near-black background with one subtle noise/grain texture and no grid, dots or glows. **Single accent: cyan `#22D3EE`.** Space Grotesk for display, system sans for body, JetBrains Mono only for small labels. No gradient headings; one accent word in the hero at most.

## Phases (a commit after each)
1. git init + branch, data file, strip deletions and deps, new layout/nav/hero (static), sections, fixes
2. Selected Work + modal + archive
3. Chat (API route + UI)
4. Neural-net canvas
5. Command palette + terminal
6. Motion + micro-interactions
7. SEO assets, responsive pass (375/768/1280/1920), Lighthouse, README update

## Facts (answered 2026-12-22)
- Graduation: final year, graduating May 2027.
- Terabeam: still current.
- LinkedIn: https://www.linkedin.com/in/puneeth-raj-45682b434/
- Availability: left blank, so the example line is used as a placeholder with `TODO(puneeth)` in `src/data/site.ts`.
- Still open (TODO(puneeth)): capstone won vs presented, production domain.

## Progress
- [x] Phase 1: repo + branch, data file, deletions, new layout/nav/hero/sections. Desktop height 11.2 → 4.6 screens; `/` first-load JS 168 → 103 kB.
- [x] Phase 2 (re-scoped 2026-12-22): projects cut to the 6 you specified (ChronoLegal featured). Archive section and filter code removed. Case-study cards, native <dialog> expanded view with pipeline diagram, DevInsight screenshots, QA internship and Selenium card linked both ways. Desktop 5.0 screens.
- [x] Phase 2 follow-ups: compact mobile cards (5.5 screens), ChronoLegal demo video (720p, 6.5 MB, account chooser cut), hero line, ParkMate as one capstone line, /card title.
- [ ] Phase 3: chat built (BM25 over site.ts, streaming route, limits, CHAT_MODEL, offline fallback, scripts/chat-check.mjs). **Waiting on an API key to run the 5 test questions.**
- [x] Light theme + intro (2026-12-22): three palettes as CSS-variable themes in `src/data/themes.ts` (paper = A Paper & Cobalt is active; B blush, C mint), checked with `node scripts/check-contrast.mjs` (all pairs AA). Aura + grain, Instrument Serif accent word, ink/accent network. Intro "Retrieved into being" (default) and "Network to name", both over the React Bits Galaxy (intro only), lazy-loaded (~8.7 kB gzip); `/` first-load JS 110 → 111 kB. OG image and favicon generated from the active theme. Dev-only toggle (bottom-left on localhost) switches palette and intro and replays. **Waiting on the pick, then delete the other palettes, the other intro and DevToggle.**
- [x] Back to dark (2026-12-22): one theme in `src/data/themes.ts` (#0A0A0B, cyan #22D3EE, grain, white-8% borders, inner highlights, glow only on the primary button hover and the [1] mark, faint cyan aura). Palettes A/B/C and the dev toggle deleted. Intro "Retrieved into being" restyled for dark and rewritten as inline JS that animates server-rendered markup (fragments visible in the first frame; no wait for hydration); Galaxy only on capable desktops. Hero reveal is transform-only (Lighthouse a11y 100 on first visit). New favicon set + web manifest. `?intro=1` replays the intro.

## React Bits components (dark)

SpotlightCard (project cards), JellyRadio (Work filter, `area` in site.ts), Magnet (hero CTAs), ScrollExpand (desktop-only ChronoLegal preview, hidden under reduced motion), BranchedMenu (Toolbox, links skills to projects), StarBorder (chat launcher, hover only), SourceStack (sources under each chat answer, also when offline), ContextMeter (chat memory, last 8 messages). Sources in `src/components/reactbits/`; local edits are noted at the top of each file.

## Shorter site (index layout)

Projects are a numbered index (01–06) with a hover preview on desktop and tap-to-expand on mobile; the case-study dialogs are unchanged. Removed the ScrollExpand section, filter, card grid and Toolbox. Contact and footer merged. Section padding halved. ChronoLegal video cropped to the app (no browser bar, taskbar or watermark). Chat launcher is a small "Ask AI" pill.

## Round: live network, linked rows, pipeline skills
- Hero network is a Canvas 2D animation (HeroNetwork.tsx): draw-in, pulses, cursor routing, click wave; static SVG under reduced motion; paused off-screen/hidden tab.
- Project rows link straight to GitHub; previews, case-study dialogs and public/projects media removed.
- Skills is a 5-stage pipeline with chips that highlight the Work rows using them.
- Certifications and the Resume button removed; availability reads "Open to AI/ML roles".
- Page height: 2835px at 1280, 3524px at 375.

## Round: contact form, orb / dot grid hero, logo-loop skills
- Contact form (ContactForm.tsx) posts to Formspree (`profile.contactForm`) with fetch; honeypot `_gotcha`, `_subject` with the name.
- Hero art (HeroArt.tsx): React Bits Orb (default) or Dot Grid (`?hero=dots`), each a lazy chunk (~5 kB gzip) loaded after first paint/intro. **Waiting on the pick, then delete the other component and the switch.**
- Neural network canvas and SVG deleted.
- Skills: two CSS logo loops; logo paths generated into src/data/logos.ts by `node scripts/gen-logos.mjs` (simple-icons is a devDependency) and lazy-loaded (~20 kB gzip).
- Page height: 2956px at 1280, 3509px at 375.

## Round: TechText name, ShinyText links, SourceStack skills, ScrollExpand reel
- Hero name: React Bits TechText (HeroName.tsx), swapped in after the intro; the h1 keeps the text for screen readers.
- Contact: GitHub and LinkedIn labels use ShinyText.
- Skills: clicking/tapping a chip opens SourceStack (SkillStack.tsx, lazy with motion + hugeicons): what the tool is (src/data/skillInfo.ts) and the projects that use it.
- Work opens with ScrollExpand (WorkReel.tsx) over a 10 s ChronoLegal clip (public/work, from the cropped demo; no taskbar frames). Skipped under reduced motion. Adds ~2 screens of scroll.
- Page height: 4732px at 1280, 5604px at 375.

## Round: LineSpiral reel, hover-only name, floating skill card
- TechText `sweep={false}`: the name effect runs only under the cursor.
- Work reel: ChronoLegal video removed; ScrollExpand (local `mediaNode` edit) now grows a cyan React Bits LineSpiral (lazy, 7.8 kB gz) and the overlay lists the six projects with a link to the index.
- Skills: the SourceStack card floats under the clicked chip (absolute, z-30) instead of adding height below the rows.
- Galaxy stars now outlive the intro: one instance in #hero-sky, pinned full-screen (z-54) between the intro backdrop and fragments, then the hero background behind the Orb. Desktop-only gate unchanged; pauses off-screen.
- Navbar redesign: transparent full-width bar at the top, morphs (Motion layout, lazy domMax features) into a 760px frosted pill after 40px; hides on scroll down past the hero; cyan scroll-progress line; sliding hover highlight; "Let's talk" focuses the contact Name field; mobile menu is a native modal <dialog>. Glass is 70% (not 60%) and inactive links fg/75 for AA over the star field. +17 kB first load.
