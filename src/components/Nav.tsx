"use client";
import { LazyMotion, MotionConfig, m as motion, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, profile, socials } from "@/data/site";

const EASE = [0.2, 0.7, 0.2, 1] as const;
const MORPH = { layout: { duration: 0.3, ease: EASE } };
const features = () => import("./motionFeatures").then((mod) => mod.default);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The "P." favicon mark. The dot pulses once on hover (globals.css, .brand). */
function Mark() {
  return (
    <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#0A0A0B" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="1.5" />
      <path fill="#F4F4F5" fillRule="evenodd" d="M16 13H34A12.5 12.5 0 0 1 34 38H26V51H16ZM26 22H33.5A3.5 3.5 0 0 1 33.5 29H26Z" />
      <circle className="brand-dot" cx="48.5" cy="45.5" r="5.5" fill="#22D3EE" />
    </svg>
  );
}

function Brand({ onClick }: { onClick?: (e: React.MouseEvent) => void }) {
  return (
    <a href="#top" onClick={onClick} className="brand flex items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight text-fg">
      <Mark />
      {profile.name}
    </a>
  );
}

/** Two lines that cross into an X. */
function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none";
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <span className={`${line} top-[6px] ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
      <span className={`${line} top-[13px] ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
    </span>
  );
}

/** In the open menu the icon starts as two lines and crosses into the X. */
function MenuIconOpening() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return <MenuIcon open={open} />;
}

/** Scroll to the contact form and put the cursor in Name. */
function talk() {
  const name = document.getElementById("cf-name");
  if (!name) return;
  name.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
  name.focus({ preventScroll: true });
}

export default function Nav() {
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();

  // Scroll-spy: the section crossing the middle of the screen is current.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [{ id: "top" }, ...nav].forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Pill after 40px. Past the hero, hide on the way down and come back on the way up,
  // but never while a nav link has keyboard focus.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) < 4) return;
      const pastHero = y > (document.getElementById("top")?.offsetHeight ?? innerHeight);
      const el = document.activeElement;
      const focused = !!el && !!header.current?.contains(el) && el.matches(":focus-visible");
      setHidden(pastHero && y > last && !focused);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // The mobile menu is a modal <dialog>: focus trap, Esc and an inert page come from the browser,
  // and globals.css locks page scroll while a dialog is open.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (menu && !d.open) d.showModal();
    if (!menu && d.open) d.close();
  }, [menu]);

  // Close the menu, then go: the page cannot scroll while it is still locked.
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenu(false);
    requestAnimationFrame(() => {
      if (id === "talk") return talk();
      document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  const lit = hovered ?? (nav.some((n) => n.id === active) ? active : null);
  const github = socials.find((s) => s.label === "GitHub");
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">
        <motion.header
          ref={header}
          onFocus={() => setHidden(false)}
          animate={{ y: hidden ? "-130%" : "0%" }}
          transition={{ duration: 0.3, ease: EASE }}
          className="fixed inset-x-0 top-0 z-40 flex justify-center px-3"
        >
          <motion.nav
            layout
            aria-label="Main"
            transition={MORPH}
            style={{ borderRadius: scrolled ? 28 : 0 }}
            className={`relative flex w-full items-center justify-between border ${
              scrolled
                ? "mt-3 max-w-[760px] border-white/10 bg-paper/70 py-2 pl-4 pr-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                : "max-w-page border-transparent bg-transparent px-2 py-4 sm:px-5"
            }`}
          >
            <motion.div layout="position" transition={MORPH}>
              <Brand />
            </motion.div>

            <motion.ul layout="position" transition={MORPH} className="hidden items-center md:flex" onPointerLeave={() => setHovered(null)}>
              {nav.map(({ id, label }) => (
                <li key={id} className="relative">
                  {lit === id && (
                    <motion.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 rounded-full bg-accent/15"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      aria-hidden="true"
                    />
                  )}
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    onPointerEnter={() => setHovered(id)}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered(null)}
                    className="relative block rounded-full px-3.5 py-1.5 text-sm text-fg/75 transition-colors hover:text-fg aria-[current]:text-fg"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </motion.ul>

            <motion.div layout="position" transition={MORPH} className="flex items-center">
              <button
                type="button"
                onClick={talk}
                className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition hover:shadow-glow md:flex"
              >
                Let&apos;s talk
                <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </button>
              <button
                type="button"
                onClick={() => setMenu(true)}
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={menu}
                className="grid h-10 w-10 place-items-center rounded-full text-fg md:hidden"
              >
                <MenuIcon open={false} />
              </button>
            </motion.div>

            {scrolled && (
              <motion.span
                aria-hidden="true"
                style={{ scaleX: scrollYProgress }}
                className="absolute inset-x-6 -bottom-px h-[2px] origin-left rounded-full bg-accent"
              />
            )}
          </motion.nav>
        </motion.header>

        <dialog
          ref={dialog}
          aria-label="Menu"
          onClose={() => setMenu(false)}
          className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-paper p-0 text-fg backdrop:bg-paper"
        >
          {menu && (
            <div className="flex h-full flex-col px-3 pb-8 pt-3">
              <div className="flex items-center justify-between py-2 pl-4 pr-2">
                <Brand onClick={(e) => go(e, "top")} />
                <button type="button" onClick={() => setMenu(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full">
                  <MenuIconOpening />
                </button>
              </div>

              <ul className="mt-10 space-y-2 px-4">
                {nav.map(({ id, label }, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.35, ease: EASE }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={active === id ? "location" : undefined}
                      className="block py-1 text-5xl font-semibold tracking-tight text-fg/70 aria-[current]:text-fg"
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.06 * nav.length, duration: 0.35 }}
                className="mt-auto space-y-6 px-4"
              >
                <button type="button" onClick={(e) => go(e, "talk")} className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent">
                  Let&apos;s talk
                  <ArrowRight aria-hidden="true" size={17} />
                </button>
                <ul className="flex gap-6 text-muted">
                  {[github, linkedin].map(
                    (s) =>
                      s && (
                        <li key={s.label}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                            {s.label}
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ),
                  )}
                  <li>
                    <a href={`mailto:${profile.email}`} className="hover:text-fg">Email</a>
                  </li>
                </ul>
              </motion.div>
            </div>
          )}
        </dialog>
      </MotionConfig>
    </LazyMotion>
  );
}
