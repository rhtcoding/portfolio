import Link from "next/link";
import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";

const socials = [
  { label: "GitHub", href: site.links.github, icon: GithubIcon, external: true },
  { label: "LinkedIn", href: site.links.linkedin, icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: "Résumé", href: site.links.resume, icon: FileText, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <Link
            href="/"
            className="font-mono text-sm font-semibold text-fg"
          >
            rohit<span className="text-accent-blue">.</span>aromal
          </Link>
          <p className="mt-1 text-sm text-faint">
            Hardware kid turned software builder. Trying to leave tech better
            than I found it.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 sm:flex-row">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} Rohit Aromal. Designed and built from
            scratch — no template harmed.
          </p>
          <p
            className="font-mono text-[10px] text-faint/60 transition-colors hover:text-accent-violet"
            title="...try it"
          >
            psst: ↑ ↑ ↓ ↓ ← → ← → B A
          </p>
        </div>
      </div>
    </footer>
  );
}
