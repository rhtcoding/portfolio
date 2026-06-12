import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/data/site";

const channels = [
  { label: "GitHub", href: site.links.github, icon: GithubIcon, external: true },
  { label: "LinkedIn", href: site.links.linkedin, icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail, external: false },
];

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedReveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 px-8 py-16 text-center backdrop-blur-sm sm:px-16 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/3 top-0 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue/25 blur-[120px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 size-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-accent-pink/20 blur-[110px]"
            />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-violet">
              05 — let&apos;s talk
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Let&apos;s build something that matters.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
              I&apos;m down for internships, collabs, hackathons — or just
              nerding out about GPUs and AI. If you&apos;re building something
              cool (or want to), my inbox is open.
            </p>
            <p className="mt-3 font-mono text-xs text-faint">
              you&apos;ve seen five pieces — the sixth one&apos;s yours.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticButton href={`mailto:${site.email}`} variant="primary">
                Drop me a line
              </MagneticButton>
              <MagneticButton
                href={site.links.resume}
                variant="ghost"
                external
              >
                Grab my résumé
              </MagneticButton>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2">
              {channels.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex size-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
