import { ArrowUpRight, Mail } from "lucide-react";
import { m } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { profile } from "@/content/profile";
import { fadeUp, staggerChildren } from "@/lib/motion";

export function Component() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <m.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="mt-8 grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
      >
        <m.section
          variants={fadeUp}
          aria-labelledby="contact-heading"
          className="flex flex-col justify-between gap-10 border-b border-border bg-surface p-7 sm:p-10 lg:border-r lg:border-b-0"
        >
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[10px] tracking-widest text-primary-text uppercase">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              Contact Info
            </p>
            <h1
              id="contact-heading"
              className="mt-5 text-balance text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl"
            >
              Reach out on
            </h1>
          </div>

          <div className="max-w-sm rounded-lg border border-dashed border-border bg-background/60 p-5">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {profile.name}
                </p>
                <p className="text-sm text-muted-foreground">{profile.role}</p>
              </div>
              <div
                aria-hidden="true"
                className="flex size-16 shrink-0 -rotate-3 flex-col items-center justify-center gap-1.5 rounded-sm border border-dashed border-primary/60 bg-primary/10 text-primary-text"
              >
                <Mail className="size-5" />
                <span className="font-mono text-[7px] leading-none tracking-[0.08em] uppercase">
                  Direct
                </span>
              </div>
            </div>
          </div>
        </m.section>

        <m.section
          variants={fadeUp}
          aria-label="Contact channels"
          className="flex min-w-0 flex-col"
        >
          <ol className="flex-1 divide-y divide-border/80">
            {profile.contactLinks.map((link) => (
              <m.li
                key={link.label}
                variants={fadeUp}
                className="grid gap-2.5 px-6 py-5 transition-colors hover:bg-surface/70 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-8 sm:py-6"
              >
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {link.label}
                </span>
                <span className="min-w-0 font-mono text-sm break-all text-foreground sm:text-[15px]">
                  {link.value}
                </span>
                <span className="justify-self-start sm:justify-self-end">
                  {link.href ? (
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary-text hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <Badge
                      variant="outline"
                      className="font-mono text-[10px] tracking-widest uppercase"
                    >
                      Placeholder
                    </Badge>
                  )}
                </span>
              </m.li>
            ))}
          </ol>
        </m.section>
      </m.div>
    </div>
  );
}
