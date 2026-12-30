import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useEffect, type MouseEvent } from "react";
import { Link, useParams } from "react-router";

import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/content/projects";

const ArchitectureDiagram = lazy(
  () => import("@/components/projects/architecture-diagram"),
);

export function Component() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] tracking-widest text-primary-text uppercase">
          Case study / Not found
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          That case study does not exist.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
          The project may have moved or the link may be incomplete.
        </p>
        <Button asChild variant="outline" className="mt-7">
          <Link to="/projects">
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
        </Button>
      </div>
    );
  }

  const hasHighlights = Boolean(
    project.highlights && project.highlights.length > 0,
  );
  const hasArchitecture = Boolean(project.architecture);
  const sections = [
    { id: "contributions", label: "Engineering contributions" },
    ...(hasHighlights ? [{ id: "features", label: "Selected features" }] : []),
    ...(hasArchitecture
      ? [{ id: "architecture", label: "System architecture" }]
      : []),
  ].map((section, index) => ({
    ...section,
    number: String(index + 1).padStart(2, "0"),
  }));

  const sectionNumber = (id: string) =>
    sections.find((section) => section.id === id)?.number ?? "";

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          Projects
        </Link>
        <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          {project.index}
        </p>
      </div>

      <header className="grid gap-8 border-b border-border py-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-12 lg:py-10">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-primary-text uppercase">
            {project.category}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {project.description}
          </p>
        </div>

        <dl className="grid content-start gap-0 self-start border-t border-border pt-4 font-mono text-[10px] tracking-widest uppercase lg:border-t-0 lg:border-l lg:border-border lg:pt-0 lg:pl-6">
          <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-3 border-b border-border/70 pb-3">
            <dt className="text-muted-foreground">Document</dt>
            <dd className="text-foreground">Case study {project.index}</dd>
          </div>
          <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-3 border-b border-border/70 py-3">
            <dt className="text-muted-foreground">Status</dt>
            <dd className="flex items-center gap-2 text-foreground">
              <span
                className="size-1 rounded-full bg-primary"
                aria-hidden="true"
              />
              {project.status}
            </dd>
          </div>
          {project.publishedAt ? (
            <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-3 border-b border-border/70 py-3">
              <dt className="text-muted-foreground">Published</dt>
              <dd className="text-foreground">{project.publishedAt}</dd>
            </div>
          ) : null}
          {project.repository ? (
            <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-3 border-b border-border/70 py-3">
              <dt className="text-muted-foreground">Repository</dt>
              <dd>
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary-text hover:underline"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              </dd>
            </div>
          ) : null}
          <div className="grid grid-cols-[82px_minmax(0,1fr)] gap-3 pt-3">
            <dt className="text-muted-foreground">Stack</dt>
            <dd className="leading-5 text-foreground/90">
              <ul className="space-y-1">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </header>

      <div className="grid gap-10 py-10 lg:grid-cols-[228px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            On this page
          </p>
          <nav aria-label="Case study sections" className="mt-3">
            <ol className="border-l border-border">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => scrollToSection(event, section.id)}
                    className="-ml-px flex items-baseline gap-2.5 border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span className="font-mono text-[10px] text-primary-text">
                      {section.number}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 space-y-12">
          <section id="contributions" className="scroll-mt-24">
            <div className="flex items-baseline gap-3 border-b border-border pb-3">
              <span className="font-mono text-[11px] tracking-widest text-primary-text">
                {sectionNumber("contributions")}
              </span>
              <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                Engineering contributions
              </h2>
            </div>
            <ol className="divide-y divide-border/60">
              {project.contributions.map((contribution, index) => (
                <li
                  key={contribution}
                  className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 py-4 text-sm leading-6 text-muted-foreground sm:grid-cols-[44px_minmax(0,1fr)]"
                >
                  <span className="pt-0.5 font-mono text-[10px] tracking-widest text-muted-foreground/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{contribution}</span>
                </li>
              ))}
            </ol>
          </section>

          {project.highlights && project.highlights.length > 0 ? (
            <section id="features" className="scroll-mt-24">
              <div className="flex items-baseline gap-3 border-b border-border pb-3">
                <span className="font-mono text-[11px] tracking-widest text-primary-text">
                  {sectionNumber("features")}
                </span>
                <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  Selected features
                </h2>
              </div>
              <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                {project.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="flex gap-3 border-b border-border/60 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    <span className="pt-0.5 font-mono text-[10px] tracking-widest text-primary-text/90">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.architecture ? (
            <section id="architecture" className="scroll-mt-24">
              <div className="flex items-baseline gap-3 border-b border-border pb-3">
                <span className="font-mono text-[11px] tracking-widest text-primary-text">
                  {sectionNumber("architecture")}
                </span>
                <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  System architecture
                </h2>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
                {project.architecture.note}
              </p>
              <figure className="mt-5">
                <Suspense
                  fallback={
                    <div className="h-[480px] animate-pulse rounded-xl border border-border bg-muted" />
                  }
                >
                  <ArchitectureDiagram architecture={project.architecture} />
                </Suspense>
                <figcaption className="mt-3 flex flex-col gap-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
                  <span>Interactive architecture view</span>
                  <span>Drag to pan · scroll to zoom</span>
                </figcaption>
              </figure>
            </section>
          ) : null}
        </article>
      </div>
    </div>
  );
}
