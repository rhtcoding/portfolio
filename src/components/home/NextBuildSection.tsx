"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { cn } from "@/lib/utils";
import {
  IMPACT,
  crackEnds,
  tIn,
  CRACKS_AT,
  FINALE_AT,
  TOTAL,
} from "./shardConfig";

// Three.js only loads on desktop, client-side — never in the mobile bundle path.
const ShardCanvas = dynamic(() => import("./ShardCanvas"), { ssr: false });

interface Facet {
  num: string;
  label: string;
  text: string;
  missing?: boolean;
}

/** The five things the page has been proving — plus the one it can't. */
const facets: Facet[] = [
  {
    num: "01",
    label: "knows the machine",
    text: "Hardware curiosity — performance, architecture, why fast things are fast.",
  },
  {
    num: "02",
    label: "builds it right",
    text: "Engineering depth — typed, structured, built to be maintained.",
  },
  {
    num: "03",
    label: "builds the right thing",
    text: "Product thinking — solving real problems for real people.",
  },
  {
    num: "04",
    label: "makes it smart",
    text: "AI as a layer that makes tools genuinely more useful.",
  },
  {
    num: "05",
    label: "makes it feel good",
    text: "Design and motion — software people actually enjoy using.",
  },
  {
    num: "06",
    label: "your idea goes here",
    text: "The missing piece. Every good build starts with a conversation.",
    missing: true,
  },
];

/**
 * Pinned floating-mirror finale, rendered in real glass (WebGL).
 * Shards of one broken pane drift in space; each takes the stage with
 * its caption, then hangs in a constellation — until every fragment
 * glides home and fuses into one clear frame.
 */
export function NextBuildSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const reduceMotion = useReducedMotion();

  // Only mount the 3D scene where it will actually be shown.
  const [show3d, setShow3d] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setShow3d(mq.matches && !reduceMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduceMotion]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const captions = gsap.utils.toArray<HTMLElement>("[data-caption]");

          gsap.set("[data-finale]", { autoAlpha: 0, scale: 0.96 });
          gsap.set("[data-cracks]", { autoAlpha: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=420%",
              pin: true,
              scrub: 0.9,
              anticipatePin: 1,
              onUpdate: (self) => {
                // The WebGL scene reads this every frame.
                progressRef.current = self.progress;
              },
            },
          });

          // Fix the timeline's length so absolute placement maps 1:1
          // onto the shared choreography clock.
          tl.to({}, { duration: TOTAL }, 0);

          facets.forEach((_, i) => {
            tl.fromTo(
              captions[i],
              { autoAlpha: 0, y: 18 },
              { autoAlpha: 1, y: 0, duration: 0.2 },
              tIn(i) + 0.25,
            );
            tl.to(captions[i], { autoAlpha: 0, y: -18, duration: 0.2 }, tIn(i) + 0.85);
          });

          tl.to("[data-cracks]", { autoAlpha: 1, duration: 0.25 }, CRACKS_AT);
          tl.to("[data-finale]", { autoAlpha: 1, scale: 1, duration: 0.4 }, FINALE_AT);
        },
      );
    },
    { scope: sectionRef },
  );

  // Reduced motion (any screen): the calm, readable version.
  const fallbackList = (
    <div className={cn("mx-auto mt-14 max-w-2xl space-y-4 px-6", !reduceMotion && "lg:hidden")}>
      {facets.map((f) => (
        <AnimatedReveal key={f.num}>
          <div
            className={cn(
              "flex items-start gap-4 rounded-2xl border bg-surface/60 p-5 backdrop-blur-sm",
              f.missing ? "border-dashed border-accent-violet/50" : "border-border",
            )}
          >
            <span
              className={cn(
                "font-mono text-sm",
                f.missing ? "text-accent-violet" : "text-accent-blue",
              )}
            >
              {f.num}
            </span>
            <div>
              <h3 className="font-mono text-sm text-fg">{f.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          </div>
        </AnimatedReveal>
      ))}
      <AnimatedReveal>
        <div className="rounded-2xl border border-border-strong bg-surface-2/60 p-8 text-center backdrop-blur-sm">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-violet">
            frame complete
          </p>
          <p className="text-gradient mt-3 text-2xl font-semibold">
            So — what do we build next?
          </p>
          <p className="mt-2 text-sm text-muted">
            That part isn&apos;t written yet. It might start with you.
          </p>
        </div>
      </AnimatedReveal>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="next"
      className="relative scroll-mt-20 overflow-hidden py-24 lg:h-screen lg:py-0"
    >
      {/* The scene IS the section — full-bleed glass, no panel */}
      {!reduceMotion && show3d && (
        <div className="absolute inset-0 hidden lg:block">
          <ShardCanvas progress={progressRef} />
        </div>
      )}

      <div className="relative z-30 mx-auto w-full max-w-6xl px-6 lg:pt-28">
        <SectionHeader
          label="04 — the next build"
          title="Pieces of the same pane"
          subtitle="Everything this page has shown you, floating in fragments. Keep scrolling — watch them find each other."
          align="center"
        />
      </div>

      {reduceMotion ? (
        fallbackList
      ) : (
        <>
          {/* Frame-aligned overlays — match the pane's world-space footprint
              (2.5 / 4.0 world units ≈ 62% of viewport height, 16:10) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden aspect-[16/10] h-[62%] -translate-x-1/2 -translate-y-1/2 lg:block">
            {/* Crack seams — light up when the shards fuse */}
            <svg
              data-cracks
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              {crackEnds.map((p, i) => (
                <line
                  key={i}
                  x1={IMPACT.x}
                  y1={IMPACT.y}
                  x2={p.x}
                  y2={p.y}
                  stroke="rgba(245,244,255,0.3)"
                  strokeWidth="0.3"
                />
              ))}
              <rect
                x="0.2"
                y="0.2"
                width="99.6"
                height="99.6"
                fill="none"
                stroke="rgba(167,139,250,0.55)"
                strokeWidth="0.4"
              />
            </svg>

            {/* Finale — the question, through the fused glass */}
            <div
              data-finale
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface/55 text-center shadow-[0_0_70px_-10px_rgba(167,139,250,0.45)] backdrop-blur-md"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-violet">
                06 / 06 — frame complete
              </p>
              <p className="text-gradient mt-4 px-8 text-4xl font-bold tracking-tight">
                So — what do we build next?
              </p>
              <p className="mt-3 max-w-md px-8 text-sm leading-relaxed text-muted">
                That part isn&apos;t written yet. It might start with you —
                keep scrolling.
              </p>
            </div>
          </div>

          {/* Caption stage — pinned near the bottom, crossfading */}
          <div className="absolute inset-x-0 bottom-[6%] z-30 hidden h-16 lg:block">
            {facets.map((f) => (
              <div
                key={f.num}
                data-caption
                className="absolute inset-0 flex flex-col items-center justify-start opacity-0"
              >
                <p
                  className={cn(
                    "font-mono text-sm",
                    f.missing ? "text-accent-violet" : "text-accent-blue",
                  )}
                >
                  {f.num} — {f.label}
                </p>
                <p className="mt-1.5 text-sm text-muted">{f.text}</p>
              </div>
            ))}
          </div>

          {/* Below lg: the readable list */}
          {fallbackList}
        </>
      )}
    </section>
  );
}
