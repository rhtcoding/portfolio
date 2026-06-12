"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { timeline } from "@/data/timeline";

const accents = [
  "text-accent-blue",
  "text-accent-violet",
  "text-accent-pink",
];

export function OriginSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and play the story as you scroll.
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const beats = gsap.utils.toArray<HTMLElement>("[data-beat]");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=180%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
            },
          });

          tl.to("[data-rail]", { scaleX: 1, duration: 3, ease: "none" }, 0);
          beats.forEach((beat, i) => {
            tl.from(
              beat,
              {
                autoAlpha: 0,
                y: 90,
                scale: 0.9,
                rotate: i % 2 === 0 ? -2 : 2,
                duration: 1,
                ease: "power2.out",
              },
              i * 0.9,
            );
          });
          tl.to({}, { duration: 0.4 }); // breathing room before unpin
        },
      );

      // Mobile: simple scroll-in reveals, no pinning.
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils.toArray<HTMLElement>("[data-beat]").forEach((beat) => {
            gsap.from(beat, {
              autoAlpha: 0,
              y: 48,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: beat, start: "top 85%" },
            });
          });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="story"
      className="scroll-mt-20 py-24 md:flex md:min-h-screen md:flex-col md:justify-center md:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeader
          label="01 — origin story"
          title="From PC parts to products"
          subtitle="The lore, in three chapters. Keep scrolling — it plays as you go."
        />

        <div className="relative mt-16">
          {/* Progress rail behind the cards (desktop) */}
          <div
            data-rail
            aria-hidden
            className="absolute -top-6 left-0 hidden h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-pink md:block"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {timeline.map((item, i) => (
              <article
                key={item.id}
                data-beat
                className="card-glow group relative h-full rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm"
              >
                <div className="flex items-baseline justify-between">
                  <span className={`font-mono text-3xl font-bold ${accents[i % accents.length]}`}>
                    {item.step}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">
                    {item.era}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-fg">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
