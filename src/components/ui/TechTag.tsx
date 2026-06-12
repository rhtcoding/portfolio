import { cn } from "@/lib/utils";

export function TechTag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}
