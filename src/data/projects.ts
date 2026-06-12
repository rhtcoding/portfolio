import type { ProjectStatus } from "@/components/ui/StatusBadge";

export interface TechnicalDecision {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line punchy descriptor shown under the title. */
  tagline: string;
  status: ProjectStatus;
  featured: boolean;
  /** Only true for projects with a dedicated case study page. */
  hasCaseStudy: boolean;
  year: string;
  /** Short kind label, e.g. "Mobile · AI". */
  kind: string;
  coverImage?: string;
  stack: string[];
  /** 1–2 sentence card summary. */
  summary: string;
  links: {
    github?: string;
    demo?: string;
  };

  // ---- Case-study-only fields (optional) -------------------------
  /** The problem the project solves. */
  problem?: string;
  /** What Rohit personally designed and built. */
  whatIBuilt?: string[];
  /** Key engineering / product decisions. */
  technicalDecisions?: TechnicalDecision[];
  /** Where the project stands and what's next. */
  statusNote?: string;
}

export const projects: Project[] = [
  {
    slug: "offscout",
    title: "OffScout",
    tagline: "Turning conference chaos into structured market intelligence.",
    status: "in-progress",
    featured: true,
    hasCaseStudy: true,
    year: "2025",
    kind: "Mobile · AI Workflow",
    coverImage: "/images/projects/offscout/cover.svg",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Node/Express", "AI Vision"],
    summary:
      "A capture-first mobile app for logging leads, business cards, photos, and voice notes at conferences — then turning that raw context into structured intelligence.",
    // Add the GitHub link once the OffScout repo is public.
    links: {},
    problem:
      "Conferences move fast. You meet dozens of people, collect a stack of business cards, snap photos, and scribble half-remembered context — then lose most of it within a week. The signal that actually matters (who to follow up with, why, and what they care about) decays before you ever act on it. OffScout exists to capture that signal in the moment and keep it usable afterward.",
    whatIBuilt: [
      "Designed and built the React Native / Expo app foundation, including navigation, theming, and a capture-first interface that gets you from intent to logged lead in seconds.",
      "Modelled the encounter workflow — each person you meet becomes an encounter with attached cards, photos, voice notes, and free-text context.",
      "Implemented a local-first data model on SQLite so the app stays fully functional offline on a crowded conference floor, with sync designed in from the start.",
      "Authored the product and engineering documentation, and drafted the architecture for the AI analysis and sync layers that turn raw captures into structured intelligence.",
    ],
    technicalDecisions: [
      {
        title: "Offline-first by default",
        detail:
          "Conference venues have terrible connectivity. Every capture writes to local SQLite immediately and is treated as the source of truth, with sync as an eventual reconciliation step — never a blocker to logging a lead.",
      },
      {
        title: "Capture-first interface",
        detail:
          "The home screen is the capture screen. The fastest path — photo, card, voice note — is always one tap away, because friction in the moment means lost data.",
      },
      {
        title: "Structured encounters, not loose notes",
        detail:
          "Rather than a flat note pile, every capture attaches to a typed encounter record. That structure is what makes later AI enrichment — extracting names, companies, and intent — tractable.",
      },
      {
        title: "AI as a layer, not a dependency",
        detail:
          "Vision and text analysis are designed as an enrichment layer over already-captured data, so the core app is useful on day one and gets smarter as the AI pipeline lands.",
      },
    ],
    statusNote:
      "The mobile foundation, capture flow, encounter model, and local data layer are in place. Next up: the sync backend (Node/Express) and the AI enrichment pipeline for card OCR and market-intelligence summaries.",
  },
  {
    slug: "studygram",
    title: "Studygram",
    tagline: "Productivity with social accountability built in.",
    status: "coming-soon",
    featured: false,
    hasCaseStudy: false,
    year: "2025",
    kind: "Social · Productivity",
    stack: ["React Native", "TypeScript", "Supabase"],
    summary:
      "A gamified study app where progress is shared with a small group — accountability that makes consistent work feel social rather than solitary.",
    links: {},
  },
  {
    slug: "planpilot",
    title: "PlanPilot AI",
    tagline: "Geospatial intelligence for UK planning decisions.",
    status: "prototype",
    featured: false,
    hasCaseStudy: false,
    year: "2025",
    kind: "Geospatial · Hackathon",
    stack: ["Node.js", "PostGIS", "Postgres"],
    summary:
      "A hackathon-built constraint engine running real-time planning checks for UK postcodes — flood risk, green belt, conservation areas — via PostGIS polygon intersections instead of static lookups.",
    links: {},
  },
  {
    slug: "aerocart",
    title: "AeroCart",
    tagline: "Co-founded SaaS getting businesses online in 14 days.",
    status: "archived",
    featured: false,
    hasCaseStudy: false,
    year: "2023–24",
    kind: "SaaS · Co-founder",
    stack: ["Product strategy", "AWS", "SaaS"],
    summary:
      "Co-founded a SaaS platform for rapid e-commerce onboarding. Selected for the Wadhwani Foundation incubator — product strategy, investor pitches, $1,000 in AWS credits.",
    links: {},
  },
  {
    slug: "agent-platform",
    title: "AI Agents + API Platform",
    tagline: "Memory architecture for agents that actually remember.",
    status: "prototype",
    featured: false,
    hasCaseStudy: false,
    year: "2025",
    kind: "AI · Personal",
    stack: ["LLM APIs", "Agent orchestration", "Semantic retrieval"],
    summary:
      "A custom memory architecture for agent systems — semantic tagging and relevance-based context retrieval beyond the LLM context window, with a control loop separating memory from reasoning.",
    links: {},
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
