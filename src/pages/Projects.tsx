import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { projects } from "@/content/projects";

export function Component() {
  const lastIndex =
    projects.at(-1)?.index ?? String(projects.length).padStart(3, "0");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
        <div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            <span>Projects</span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span>Index 001–{lastIndex}</span>
          </p>
          <h1 className="mt-4 text-balance text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            current & past work, case studies
          </h1>
        </div>

        <div className="lg:pb-1">
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            <span>
              <span className="text-foreground">
                {String(projects.length).padStart(2, "0")}
              </span>{" "}
              entries
            </span>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
          </p>
        </div>
      </header>

      <section aria-label="Project index" className="mt-10">
        <div className="hidden grid-cols-[64px_minmax(0,1fr)_180px_190px_28px] gap-6 border-b border-border pb-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase lg:grid">
          <span>Index</span>
          <span>Project</span>
          <span>Stack</span>
          <span>Status</span>
          <span className="sr-only">Open case study</span>
        </div>

        <ol className="divide-y divide-border/80">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/projects/${project.slug}`}
                className="group -mx-3 grid gap-4 rounded-lg px-3 py-6 transition-colors hover:bg-surface/70 lg:grid-cols-[64px_minmax(0,1fr)_180px_190px_28px] lg:items-start lg:gap-6"
              >
                <span className="font-mono text-xs tracking-widest text-primary-text lg:pt-1.5">
                  {project.index}
                </span>

                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-balance text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary-text sm:text-2xl">
                      {project.name}
                    </h2>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-text lg:hidden"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {project.category}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-foreground/85 uppercase lg:flex-col lg:gap-1.5 lg:pt-1.5">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="lg:pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] tracking-widest whitespace-nowrap text-muted-foreground uppercase">
                    <span
                      className="size-1 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>

                <span
                  className="hidden justify-end pt-1.5 lg:flex"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-text" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
