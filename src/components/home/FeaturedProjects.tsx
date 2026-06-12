"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  FeaturedProjectCard,
  ProjectCard,
} from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const count = projects.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and scrub the track sideways.
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          if (!track) return;
          const distance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          const scrollTween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => "+=" + distance(),
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                // Live "01 / 04" counter + progress bar under the header.
                const idx = Math.min(
                  count,
                  Math.max(1, Math.round(self.progress * (count - 1)) + 1),
                );
                if (counterRef.current) {
                  counterRef.current.textContent = String(idx).padStart(2, "0");
                }
                if (barRef.current) {
                  barRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          // The flagship card assembles piece by piece as the section arrives —
          // badge, title, tagline, summary, stack, links snapping in like parts.
          gsap.from("[data-assemble]", {
            autoAlpha: 0,
            y: 36,
            stagger: 0.08,
            duration: 0.6,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
          });

          // Cover image drifts against the track for depth.
          gsap.fromTo(
            "[data-cover]",
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-featured]",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );

          // Each card pops in as it enters the horizontal viewport.
          gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((card, i) => {
            gsap.from(card, {
              autoAlpha: 0,
              y: 64,
              scale: 0.9,
              rotation: i % 2 ? 2.5 : -2.5,
              duration: 0.7,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: "left 88%",
              },
            });
          });
        },
      );

      // Mobile: simple scroll-in reveals.
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils.toArray<HTMLElement>("[data-project-card]").forEach((card) => {
            gsap.from(card, {
              autoAlpha: 0,
              y: 48,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 85%" },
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
      id="work"
      className="scroll-mt-20 py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            label="02 — proof of work"
            title="Stuff I've actually built"
            subtitle="Real projects, real decisions, real lessons. The flagship gets the full case study."
          />
          <div className="hidden flex-col items-end gap-2 pb-2 lg:flex">
            <span className="font-mono text-xs text-muted">
              <span ref={counterRef} className="text-fg">
                01
              </span>{" "}
              / {String(count).padStart(2, "0")}
            </span>
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-surface-2">
              <div
                ref={barRef}
                className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-pink"
              />
            </div>
            <span aria-hidden className="font-mono text-[10px] text-faint">
              scroll to explore →
            </span>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-14 flex flex-col gap-6 px-6 lg:mt-12 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(1.5rem,calc((100vw-72rem)/2))] lg:pr-24"
      >
        {featured && (
          <div
            data-project-card
            data-featured
            className="lg:w-[64vw] lg:max-w-[880px] lg:shrink-0"
          >
            <FeaturedProjectCard project={featured} className="h-full" />
          </div>
        )}
        {others.map((project) => (
          <div
            key={project.slug}
            data-project-card
            data-pop
            className="lg:w-[24rem] lg:shrink-0"
          >
            <ProjectCard project={project} className="lg:h-full" />
          </div>
        ))}

        {/* End cap — the journey hands off to the next chapter */}
        <div data-project-card data-pop className="lg:w-[22rem] lg:shrink-0">
          <div className="flex h-full min-h-[16rem] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border-strong bg-surface/30 p-8 text-center">
            <span className="font-mono text-sm text-accent-violet">
              {"// your project here?"}
            </span>
            <p className="max-w-[16rem] text-sm leading-relaxed text-muted">
              Always hunting for the next thing worth building — ideally with
              people who care as much as I do.
            </p>
            <MagneticButton href="/#contact" variant="ghost">
              Let&apos;s talk
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
