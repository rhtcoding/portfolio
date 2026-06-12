"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const chapters = [
  { id: "story", num: "01", label: "origin" },
  { id: "work", num: "02", label: "work" },
  { id: "skills", num: "03", label: "toolkit" },
  { id: "next", num: "04", label: "next?" },
  { id: "contact", num: "05", label: "contact" },
];

/**
 * Fixed chapter indicator (desktop only). Shows where you are in the
 * story and lets you jump — the table of contents for the journey.
 */
export function ChapterRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A section is "active" when it crosses the middle of the viewport.
      { rootMargin: "-45% 0px -45% 0px" },
    );

    for (const { id } of chapters) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapters"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 xl:flex"
    >
      {chapters.map(({ id, num, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`/#${id}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex items-center gap-2.5"
          >
            <span
              className={cn(
                "font-mono text-[10px] tracking-widest transition-all duration-300",
                isActive
                  ? "text-accent-violet opacity-100"
                  : "translate-x-1 text-faint opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
              )}
            >
              {num} · {label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "h-6 w-1.5 bg-accent-violet shadow-[0_0_10px_2px_rgba(167,139,250,0.4)]"
                  : "size-1.5 bg-faint/60 group-hover:bg-muted",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
