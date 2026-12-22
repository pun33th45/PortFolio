import { profile, socials } from "@/data/site";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-page px-5 py-24 sm:px-8">
        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Building something with AI? Let&apos;s talk.
        </h2>
        <p className="mt-4 text-muted">{profile.availability}.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <CopyEmail email={profile.email} />
          <a href={`mailto:${profile.email}`} className="text-fg/90 underline-offset-4 hover:underline">{profile.email}</a>
        </div>
    </section>
  );
}

export function Footer() {
  return (
      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <ul className="flex gap-6">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{s.label}</a></li>
            ))}
            <li><a href={profile.resume} className="hover:text-fg">Resume</a></li>
          </ul>
        </div>
      </footer>
  );
}
