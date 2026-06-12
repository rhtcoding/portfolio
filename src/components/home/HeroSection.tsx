"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsapConfig";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/data/site";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const roles = ["gaming PCs", "mobile apps", "AI workflows", "things that matter"];

/** Cycling "I build ___" line — the hero's heartbeat. */
function RoleCycler() {
  const reduceMotion = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [reduceMotion]);

  if (reduceMotion) {
    return <span className="text-accent-blue">{roles[roles.length - 1]}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-accent-blue"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: orbs drift at different speeds, content gently fades as you scroll away.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrub = {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to("[data-orb='1']", { yPercent: 45, scrollTrigger: scrub });
        gsap.to("[data-orb='2']", { yPercent: -35, scrollTrigger: scrub });
        gsap.to("[data-orb='3']", { yPercent: 60, xPercent: -20, scrollTrigger: scrub });
        gsap.to("[data-hero-content]", {
          yPercent: 18,
          autoAlpha: 0.1,
          scrollTrigger: scrub,
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Ambient gradient orbs — bigger, brighter, alive */}
      <div
        data-orb="1"
        aria-hidden
        className="pointer-events-none absolute -left-32 top-[15%] size-[520px] rounded-full bg-accent-blue/30 blur-[130px]"
      />
      <div
        data-orb="2"
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-[20%] size-[460px] rounded-full bg-accent-violet/25 blur-[130px]"
      />
      <div
        data-orb="3"
        aria-hidden
        className="pointer-events-none absolute left-[40%] top-[60%] size-[360px] rounded-full bg-accent-pink/20 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          data-hero-content
          variants={reduceMotion ? undefined : container}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="max-w-3xl text-center md:text-left"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted backdrop-blur"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-accent-cyan" />
            {site.role}
          </motion.span>

          <motion.p
            variants={item}
            className="mt-8 font-mono text-sm text-muted sm:text-base"
          >
            hey, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="text-gradient mt-2 pb-2 text-6xl font-bold leading-[1.02] tracking-tight sm:text-7xl md:text-8xl"
          >
            Rohit Aromal
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 font-mono text-sm text-muted sm:text-base"
          >
            I build <RoleCycler />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 text-lg leading-relaxed text-muted sm:text-xl md:max-w-2xl"
          >
            I started by building gaming PCs. Now I build{" "}
            <span className="font-medium text-fg">
              software that&apos;s actually fun to use
            </span>{" "}
            — studying CS at King&apos;s, shipping AI-powered products, and
            chasing one goal: make tech that genuinely makes things better.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row md:items-start"
          >
            <MagneticButton href="/#work" variant="primary">
              See what I&apos;ve built
            </MagneticButton>
            <MagneticButton href="/#contact" variant="ghost">
              Say hi
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="/#story"
        aria-label="Scroll to story"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-faint transition-colors hover:text-fg"
      >
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown className="size-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
