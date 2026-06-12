"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";

/**
 * The narrative thread. A short vertical line draws itself between
 * sections as you scroll, ending in a node and a connective phrase —
 * so each chapter visibly hands off to the next.
 */
export function SectionBridge({ phrase }: { phrase: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bridge-line]", {
          scaleY: 0,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            end: "top 45%",
            scrub: true,
          },
        });
        gsap.from("[data-bridge-phrase]", {
          autoAlpha: 0,
          y: 14,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 65%",
            end: "top 40%",
            scrub: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="flex flex-col items-center gap-5 py-16 sm:py-20"
    >
      <div
        data-bridge-line
        className="h-16 w-px bg-gradient-to-b from-transparent via-accent-violet/60 to-accent-violet sm:h-20"
      />
      <div className="size-1.5 rounded-full bg-accent-violet shadow-[0_0_12px_2px_rgba(167,139,250,0.5)]" />
      <p
        data-bridge-phrase
        className="font-mono text-xs tracking-wide text-muted"
      >
        {phrase}
      </p>
    </div>
  );
}
