import { profile, socials } from "@/data/site";
import ContactForm from "./ContactForm";

/** Contact and footer in one block: email and links beside the form on desktop, above it on mobile. */
export default function Contact() {
  return (
    <footer id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-page px-5 py-10 sm:px-8 md:py-14">
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Building something with AI? Let&apos;s talk.
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
          <div>
            <p className="text-muted">{profile.availability}</p>
            <a href={`mailto:${profile.email}`} className="mt-3 inline-block break-all text-lg text-fg/90 underline-offset-4 hover:underline">{profile.email}</a>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                  {s.label}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
        <p className="mt-10 text-xs text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
