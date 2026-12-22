import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile, socials } from "@/data/site";
import ContactForm from "./ContactForm";
import { theme } from "@/data/themes";
import ShinyTextJs from "./reactbits/ShinyText";
import { loose } from "./reactbits/loose";

const ShinyText = loose(ShinyTextJs);

const icons: Record<string, typeof Mail> = { GitHub: Github, LinkedIn: Linkedin };
// "github.com/pun3…" style label from a profile URL.
const short = (href: string) => { const u = new URL(href); return (u.hostname.replace(/^www\./, "") + u.pathname).replace(/\/$/, ""); };

const card =
  "group flex items-center gap-4 rounded-xl border border-rule bg-surface px-5 py-4 transition-colors hover:border-accent focus-visible:border-accent";

/** Contact and footer in one block: email and profile buttons beside the form on desktop, above it on mobile. */
export default function Contact() {
  const links = [
    { label: "Email", sub: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
    ...socials.map((s) => ({ label: s.label, sub: short(s.href), href: s.href, Icon: icons[s.label] ?? ArrowUpRight, external: true })),
  ];
  return (
    <footer id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Building something with AI? Let&apos;s talk.
        </h2>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
          <div>
            <p className="flex items-center gap-2 text-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </p>
            <ul className="mt-5 grid gap-3">
              {links.map(({ label, sub, href, Icon, external }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={card}>
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">
                        {/* GitHub and LinkedIn get a cyan sheen every few seconds (React Bits ShinyText; static under reduced motion). */}
                        {external ? <ShinyText text={label} color={theme.fg} shineColor={theme.accent} speed={2.4} delay={2.5} /> : label}
                      </span>
                      <span className="block truncate text-sm text-muted">{sub}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none" />
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
        <p className="mt-10 text-xs text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
