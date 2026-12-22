import { profile, socials } from "@/data/site";
import CopyEmail from "./CopyEmail";

/** Contact and footer in one block. Extra bottom padding on mobile keeps the chat pill off the last line. */
export default function Contact() {
  return (
    <footer id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-page px-5 pb-20 pt-10 sm:px-8 md:pb-10 md:pt-14">
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Building something with AI? Let&apos;s talk.
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <CopyEmail email={profile.email} />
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
