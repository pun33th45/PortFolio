import { profile, socials } from "@/data/site";

/** Contact and footer in one block. */
export default function Contact() {
  return (
    <footer id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Building something with AI? Let&apos;s talk.
        </h2>
        <p className="mt-2 text-muted">{profile.availability}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${profile.email}`} className="text-fg/90 underline-offset-4 hover:underline">{profile.email}</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
              {s.label}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
