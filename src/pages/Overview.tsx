import { ArrowRight, ArrowUpRight, Braces, Layers, Server } from "lucide-react";
import { m } from "motion/react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";
import { fadeUp, staggerChildren } from "@/lib/motion";

const focusIcons = [Braces, Layers, Server];

const exploreLinks = [
  {
    to: "/experience",
    title: "Experience",
    description: "current/past roles, responsibilities and achievements.",
  },
  {
    to: "/skills",
    title: "Skills",
    description: "tools and technologies I have experience with.",
  },
  {
    to: "/contact",
    title: "Contact",
    description: "reach out to me.",
  },
];

export function Component() {
  const [leadProject, ...secondaryProjects] = projects.slice(0, 3);
  const coreStack = profile.stackHighlights.slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="relative isolate border-b border-border pb-12 sm:pb-16">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute top-0 right-0 -z-10 hidden h-52 w-52 opacity-55 [mask-image:radial-gradient(circle_at_top_right,black,transparent_72%)] lg:block"
        />

        <m.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14"
        >
          <m.div variants={fadeUp} className="max-w-3xl">
            <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              {profile.role}
            </p>
            <h1 className="mt-5 text-balance text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.15rem]">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {profile.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/projects">
                  Explore projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Get in touch</Link>
              </Button>
            </div>
          </m.div>

          <m.aside
            variants={fadeUp}
            aria-label="Profile summary"
            className="lg:border-l lg:border-border lg:pl-8"
          >
            <div className="flex items-center justify-between gap-4 border-t border-border pt-4 lg:border-t-0 lg:pt-0">
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                in a nutshell
              </p>
              <p className="font-mono text-[10px] tracking-widest text-primary-text uppercase">
                profile
              </p>
            </div>

            <dl className="mt-5 divide-y divide-border/70 border-y border-border/70">
              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  Focus
                </dt>
                <dd className="mt-3">
                  <ol className="space-y-2">
                    {profile.focusAreas.map((area, index) => (
                      <li
                        key={area.title}
                        className="flex items-baseline gap-3 text-sm text-foreground"
                      >
                        <span className="font-mono text-[10px] text-primary-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {area.title}
                      </li>
                    ))}
                  </ol>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  Core stack
                </dt>
                <dd className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5 font-mono text-[11px] tracking-wide text-foreground/85 uppercase">
                  {coreStack.map((technology, index) => (
                    <span
                      key={technology}
                      className="inline-flex items-baseline gap-2 whitespace-nowrap"
                    >
                      {technology}
                      {index < coreStack.length - 1 ? (
                        <span className="text-border" aria-hidden="true">
                          /
                        </span>
                      ) : null}
                    </span>
                  ))}
                </dd>
              </div>

              <div className="flex items-center gap-2 py-4 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                <span
                  className="size-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                last updated:{" "}
                <span className="text-foreground">Dec 29, 2026</span>
              </div>
            </dl>
          </m.aside>
        </m.div>
      </section>

      <section className="mt-14 sm:mt-16">
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              Technical focus
            </p>
            <h2 className="mt-1 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Where I work
            </h2>
          </div>
          <span className="hidden font-mono text-[10px] tracking-widest text-muted-foreground uppercase sm:block">
            {profile.focusAreas.length} areas
          </span>
        </div>

        <div className="grid md:grid-cols-3">
          {profile.focusAreas.map((area, index) => {
            const Icon = focusIcons[index] ?? Server;

            return (
              <article
                key={area.title}
                className={cn(
                  "group py-6 md:py-7",
                  index > 0 &&
                    "border-t border-border/70 md:border-t-0 md:border-l md:border-border/70 md:pl-7",
                  index < profile.focusAreas.length - 1 && "md:pr-7",
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="mt-1 text-lg font-medium tracking-tight text-foreground">
                    {area.title}
                  </h3>
                  <Icon className="size-4 text-muted-foreground transition-colors duration-200 group-hover:text-primary-text" />
                </div>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {area.description}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-8 bg-primary/60 transition-all duration-300 group-hover:w-16"
                />
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-14 sm:mt-16">
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              Selected work
            </p>
            <h2 className="mt-1 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Featured projects
            </h2>
          </div>
          <Button asChild variant="ghost" size="sm" className="-mr-2">
            <Link to="/projects">
              All projects
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>

        {leadProject ? (
          <Link
            to={`/projects/${leadProject.slug}`}
            className="group grid gap-6 border-b border-border py-8 transition-colors lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-widest uppercase">
                <span className="text-primary-text">{leadProject.index}</span>
                <span className="text-border" aria-hidden="true">
                  /
                </span>
                <span className="text-muted-foreground">
                  {leadProject.category}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary-text sm:text-3xl">
                {leadProject.name}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                {leadProject.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-text">
                Read case study
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>

            <div className="lg:border-l lg:border-border/70 lg:pl-8">
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                Stack
              </p>
              <ul className="mt-3 grid gap-x-6 gap-y-2 font-mono text-[11px] tracking-wide text-foreground/85 uppercase sm:grid-cols-2 lg:grid-cols-1">
                {leadProject.technologies
                  .slice(0, 5)
                  .map((technology, index) => (
                    <li
                      key={technology}
                      className="flex items-baseline gap-2.5"
                    >
                      <span className="font-mono text-[10px] text-primary-text/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {technology}
                    </li>
                  ))}
              </ul>
            </div>
          </Link>
        ) : null}

        {secondaryProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2">
            {secondaryProjects.map((project, index) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className={cn(
                  "group flex flex-col py-7",
                  index === 0
                    ? "sm:pr-7"
                    : "border-t border-border/70 sm:border-t-0 sm:border-l sm:border-border/70 sm:pl-7",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-widest uppercase">
                    <span className="text-primary-text">{project.index}</span>
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                    <span className="text-muted-foreground">
                      {project.category}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-text"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-primary-text sm:text-xl">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-4 font-mono text-[10px] tracking-wide text-muted-foreground/90 uppercase">
                  {project.technologies.slice(0, 4).join(" / ")}
                </p>
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mt-14 sm:mt-16">
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          <span>more...</span>
          {/* <span className="h-px flex-1 bg-border" aria-hidden="true" /> */}
        </div>

        <div className="mt-6 grid border-y border-border sm:grid-cols-3">
          {exploreLinks.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "group flex flex-col gap-2 py-5",
                index > 0 &&
                  "border-t border-border/70 sm:border-t-0 sm:border-l sm:border-border/70 sm:pl-6",
                index < exploreLinks.length - 1 && "sm:pr-6",
              )}
            >
              {/* <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-widest text-primary-text uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-text"
                  aria-hidden="true"
                />
              </div> */}

              <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-primary-text">
                  {item.title}
                </h2>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-text"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
