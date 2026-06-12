# rohitaromal.com

My personal portfolio — designed and built from scratch. Dark, cinematic, and intentional: an introduction, an origin story, projects, a toolkit, and a finale where six glass shards assemble into one frame.

## Highlights

- **Scroll-driven storytelling** — pinned sections choreographed with GSAP ScrollTrigger: an origin timeline that plays as you scroll, a horizontal project showcase with a live progress counter, and narrative "bridges" that draw themselves between chapters
- **Real glass, real light** — the finale renders physically-based glass shards in WebGL (React Three Fiber): transmission, refraction, iridescence, environment reflections. Each shard carries a live animated canvas texture (circuit pulses, self-typing code, a wandering wireframe cursor, a firing neural net, easing-curve riders)
- **Performance-conscious** — fully static output, Three.js dynamically imported on desktop only, mobile gets clean fallbacks
- **Accessible** — `prefers-reduced-motion` swaps every animation for readable static layouts; semantic HTML; keyboard-friendly
- **Easter eggs** — try the Konami code. Check the console. Tab away and come back.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Motion for React · GSAP ScrollTrigger · React Three Fiber / drei / Three.js

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

Content lives in typed data files (`src/data/`) — no CMS, no MDX, just edit and ship.

---

Built by [Rohit Aromal](https://www.linkedin.com/in/rohit-aromal) — CS @ King's College London.
