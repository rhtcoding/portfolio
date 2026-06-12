import { cn } from "@/lib/utils";

export type ProjectStatus =
  | "shipped"
  | "in-progress"
  | "prototype"
  | "archived"
  | "coming-soon";

const config: Record<ProjectStatus, { label: string; dot: string; text: string }> = {
  shipped: { label: "Shipped", dot: "bg-emerald-400", text: "text-emerald-300" },
  "in-progress": { label: "In Progress", dot: "bg-amber-400", text: "text-amber-300" },
  prototype: { label: "Prototype", dot: "bg-accent-blue", text: "text-accent-blue" },
  archived: { label: "Archived", dot: "bg-zinc-500", text: "text-zinc-400" },
  "coming-soon": { label: "Coming Soon", dot: "bg-accent-violet", text: "text-accent-violet" },
};

export function StatusBadge({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const { label, dot, text } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider",
        text,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dot)} aria-hidden />
      {label}
    </span>
  );
}
