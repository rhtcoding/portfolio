"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/**
 * Konami code (↑↑↓↓←→←→BA) toggles party mode — the site's gradients
 * start cycling through the entire color wheel. A little reward for
 * people who poke around.
 */
export function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null);

  // The tab notices when you leave.
  useEffect(() => {
    let original = document.title;
    const onVis = () => {
      if (document.hidden) {
        original = document.title;
        document.title = "👀 the shards miss you";
      } else {
        document.title = original;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // A hello for anyone technical enough to open DevTools.
  useEffect(() => {
    console.log(
      "%c👋 oh hey, a fellow source-diver",
      "font-size:16px; font-weight:bold; background:linear-gradient(90deg,#5b9dff,#a78bfa,#f472b6); -webkit-background-clip:text; color:transparent; padding:4px 0;",
    );
    console.log(
      "%cThis site is handbuilt — Next.js + Tailwind + GSAP, no template.\n" +
        "Curious how something works? Ask me: rohit@aromal.net\n" +
        "P.S. try the Konami code. ↑↑↓↓←→←→BA",
      "font-size:12px; color:#a8a6c8; line-height:1.6;",
    );
  }, []);

  useEffect(() => {
    let progress = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;

      if (progress === KONAMI.length) {
        progress = 0;
        const on = document.documentElement.classList.toggle("party-mode");
        setToast(
          on
            ? "🎮 PARTY MODE unlocked — you know the classics"
            : "party's over... for now 😌",
        );
        clearTimeout(timeout);
        timeout = setTimeout(() => setToast(null), 4000);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          role="status"
          className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-border-strong bg-surface-2/90 px-5 py-2.5 font-mono text-sm text-fg shadow-lg backdrop-blur-xl"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
