"use client";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/site";

export default function Nav() {
  const [active, setActive] = useState("");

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

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule/60 bg-paper/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-page items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-semibold tracking-tight">
          <span className="sm:hidden">PR</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="flex gap-4 text-sm sm:gap-7">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="text-muted transition-colors hover:text-fg aria-[current]:text-fg"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
