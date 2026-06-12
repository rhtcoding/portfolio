import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { TechTag } from "@/components/ui/TechTag";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="03 — the toolkit"
          title="What I build with"
          subtitle="Depth where it matters, breadth where it's useful. No skill bars — they lie anyway."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <AnimatedReveal key={group.label} delay={i * 0.08}>
              <div className="card-glow h-full rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-base font-semibold text-fg">
                    {group.label}
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    {group.note}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechTag key={skill}>{skill}</TechTag>
                  ))}
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
