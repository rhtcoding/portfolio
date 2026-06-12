import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechTag } from "@/components/ui/TechTag";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatedReveal>
      <section className="border-t border-border py-12 sm:py-16">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-blue">
          {label}
        </span>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6 max-w-3xl">{children}</div>
      </section>
    </AnimatedReveal>
  );
}

export function CaseStudyLayout({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-4xl px-6 pb-24 pt-28 sm:pt-32">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-4" />
        Back to work
      </Link>

      {/* Hero */}
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="font-mono text-xs uppercase tracking-wider text-faint">
            {project.kind} · {project.year}
          </span>
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-accent-blue/90">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <TechTag key={s}>{s}</TechTag>
          ))}
        </div>

        {(project.links.github || project.links.demo) && (
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm text-fg transition-colors hover:border-border-strong"
              >
                <GithubIcon className="size-4" />
                View code
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm text-fg transition-colors hover:border-border-strong"
              >
                <ExternalLink className="size-4" />
                Live demo
              </a>
            )}
          </div>
        )}
      </header>

      {/* Cover */}
      {project.coverImage && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
          <Image
            src={project.coverImage}
            alt={`${project.title} cover`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Body */}
      <div className="mt-12">
        {project.problem && (
          <Section label="Overview" title="The problem">
            <p className="text-base leading-relaxed text-muted">
              {project.problem}
            </p>
          </Section>
        )}

        {project.whatIBuilt && project.whatIBuilt.length > 0 && (
          <Section label="My role" title="What I built">
            <ul className="space-y-4">
              {project.whatIBuilt.map((point, i) => (
                <li key={i} className="flex gap-3 text-base leading-relaxed text-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-blue" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.technicalDecisions && project.technicalDecisions.length > 0 && (
          <Section label="Engineering" title="Key technical decisions">
            <div className="grid gap-4 sm:grid-cols-2">
              {project.technicalDecisions.map((d) => (
                <div
                  key={d.title}
                  className="rounded-2xl border border-border bg-surface/50 p-6"
                >
                  <h3 className="text-base font-semibold text-fg">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {project.statusNote && (
          <Section label="Where it stands" title="Status & next steps">
            <p className="text-base leading-relaxed text-muted">
              {project.statusNote}
            </p>
          </Section>
        )}
      </div>

      {/* Footer nav */}
      <div className="mt-12 border-t border-border pt-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          Back to all work
        </Link>
      </div>
    </article>
  );
}
