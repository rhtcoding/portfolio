export interface SkillGroup {
  label: string;
  /** Short note framing the group. */
  note: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    note: "the ones I think in",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    note: "the shipping toolkit",
    skills: ["React", "React Native", "Next.js", "Expo", "Node / Express", "Tailwind CSS"],
  },
  {
    label: "AI & Systems",
    note: "the fun stuff",
    skills: ["LLM APIs", "AI workflow design", "Computer architecture", "Data modelling", "SQLite / Postgres"],
  },
  {
    label: "Tools & Practice",
    note: "how things get done",
    skills: ["Git", "Vercel", "Figma", "Product thinking", "Technical writing"],
  },
];
