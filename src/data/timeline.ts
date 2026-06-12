export interface TimelineItem {
  id: string;
  /** Step index shown as a monospace marker. */
  step: string;
  era: string;
  title: string;
  description: string;
}

export const timeline: TimelineItem[] = [
  {
    id: "hardware",
    step: "01",
    era: "the spark",
    title: "Fell in love with the machine",
    description:
      "It started with building gaming PCs — picking parts, obsessing over benchmarks, asking why one GPU crushed another. I wasn't just playing games; I was hooked on the machine underneath. That obsession with how computers actually work never left.",
  },
  {
    id: "cs",
    step: "02",
    era: "the grind",
    title: "Learned to speak its language",
    description:
      "Before uni I'd already co-founded AeroCart, a SaaS startup that made it into the Wadhwani incubator. Then CS at King's gave the curiosity structure — algorithms, systems, first principles. Building software stopped being homework and became the thing I'd rather be doing.",
  },
  {
    id: "builder",
    step: "03",
    era: "right now",
    title: "Building things that matter",
    description:
      "Now I'm building AI-powered products like OffScout — tools that start messy, become genuinely useful, and teach me something real. The goal isn't just shipping code. It's making tech that actually makes things better for people.",
  },
];
