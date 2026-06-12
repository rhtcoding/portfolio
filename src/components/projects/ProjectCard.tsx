import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechTag } from "@/components/ui/TechTag";
import { cn } from "@/lib/utils";

/** Large hero card for the flagship project. */
export function FeaturedProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "card-glow group relative overflow-hidden rounded-3xl border border-border bg-surface/60 backdrop-blur-sm",
        className,
      )}
    >
      <div className="grid md:grid-cols-2">
        {/* Cover */}
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border md:aspect-auto md:border-b-0 md:border-r">
          {project.coverImage && (
            <Image
              src={project.coverImage}
              alt={`${project.title} cover`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              data-cover
              className="scale-[1.12] object-cover transition-transform duration-500 group-hover:scale-[1.16]"
            />
          )}
        </div>

        {/* Content — [data-assemble] children snap in one by one on desktop */}
        <div className="flex flex-col p-8 sm:p-10">
          <div data-assemble className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs uppercase tracking-wider text-faint">
              {project.kind}
            </span>
          </div>

          <h3 data-assemble className="mt-5 text-2xl font-semibold text-fg sm:text-3xl">
            {project.title}
          </h3>
          <p data-assemble className="mt-2 text-base text-accent-blue/90">
            {project.tagline}
          </p>
          <p data-assemble className="mt-4 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <div data-assemble className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 6).map((s) => (
              <TechTag key={s}>{s}</TechTag>
            ))}
          </div>

          <div data-assemble className="mt-auto flex flex-wrap items-center gap-4 pt-8">
            {project.hasCaseStudy && (
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-white"
              >
                Read the case study
                <ArrowUpRight className="size-4" />
              </Link>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                <GithubIcon className="size-4" />
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Compact card for secondary projects. */
export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const clickable = project.hasCaseStudy;

  const inner = (
    <article
      className={cn(
        "card-glow group flex h-full flex-col rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <StatusBadge status={project.status} />
        {clickable && (
          <ArrowUpRight className="size-4 text-faint transition-colors group-hover:text-fg" />
        )}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-fg">{project.title}</h3>
      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-faint">
        {project.kind}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {project.stack.slice(0, 3).map((s) => (
          <TechTag key={s}>{s}</TechTag>
        ))}
      </div>
    </article>
  );

  if (clickable) {
    return (
      <Link href={`/projects/${project.slug}`} className="block h-full">
        {inner}
      </Link>
    );
  }
  return inner;
}
