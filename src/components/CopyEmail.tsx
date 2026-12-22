"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${email}`; // clipboard blocked: fall back to the mail app
    }
  }

  return (
    <button
      onClick={copy}
      className="rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition hover:shadow-glow"
    >
      <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}
