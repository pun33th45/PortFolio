"use client";
import { useRef, useState } from "react";
import { profile } from "@/data/site";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const input =
  "mt-1.5 w-full rounded-lg border border-rule bg-surface px-3 py-2.5 text-fg placeholder:text-muted/70 transition-colors hover:border-fg/25 focus:border-accent aria-[invalid=true]:border-red-400";

/** Posts to Formspree with fetch (no reload). Fields stay filled on error so nothing typed is lost. */
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const thanks = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (f: Field) => String(data.get(f) ?? "").trim();
    const emailOk = (form.elements.namedItem("email") as HTMLInputElement).validity.valid;

    const next: Errors = {};
    if (!value("name")) next.name = "Enter your name.";
    if (!value("email")) next.email = "Enter your email address.";
    else if (!emailOk) next.email = "Enter a valid email address, like name@example.com.";
    if (!value("message")) next.message = "Write a message.";
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();

    data.set("_subject", `Portfolio message from ${value("name")}`);
    setStatus("sending");
    try {
      const res = await fetch(profile.contactForm, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      requestAnimationFrame(() => thanks.current?.focus());
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="flex items-center gap-3 rounded-lg border border-rule bg-surface p-5 text-lg">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path className="check-draw" d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
        Thanks, I&apos;ll reply soon.
      </div>
    );

  const field = (name: Field) => ({
    id: `cf-${name}`,
    name,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    onInput: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const error = (name: Field) =>
    errors[name] && <p id={`cf-${name}-error`} className="mt-1.5 text-sm text-red-300">{errors[name]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className="text-sm font-medium">Name</label>
        <input {...field("name")} type="text" autoComplete="name" className={input} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="cf-email" className="text-sm font-medium">Email</label>
        <input {...field("email")} type="email" autoComplete="email" className={input} />
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="text-sm font-medium">Message</label>
        <textarea {...field("message")} rows={4} className={`${input} resize-y`} />
        {error("message")}
      </div>
      {/* Honeypot: people never see or fill it; Formspree drops submissions where it has a value. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {/* Row-reversed: the button sits at the right edge, any error message to its left. */}
      <div className="flex flex-row-reverse flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="assertive" className="text-sm text-red-300">
          {status === "error" && (
            <>Something went wrong. Email me at <a href={`mailto:${profile.email}`} className="underline underline-offset-4">{profile.email}</a></>
          )}
          {Object.keys(errors).some((k) => errors[k as Field]) && status !== "error" && "Check the highlighted fields."}
        </p>
      </div>
    </form>
  );
}
