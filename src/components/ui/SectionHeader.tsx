import { cn } from "@/lib/utils";
import { AnimatedReveal } from "./AnimatedReveal";

interface SectionHeaderProps {
  /** Small monospace eyebrow label, e.g. "01 — Origin". */
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <AnimatedReveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {label && (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-blue">
          {label}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>
      )}
    </AnimatedReveal>
  );
}
