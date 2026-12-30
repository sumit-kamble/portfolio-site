import { m } from "motion/react";

import { fadeUp, staggerChildren } from "@/lib/motion";

const placeholderRecords = [
  {
    slot: "01",
    heading: "Software Engineer",
    description:
      "Worked as Backend Engineer. Developed and maintained RESTful APIs, implemented microservices architecture and optimized API performance.",
    company: "Impetus Technologies",
    period: "May 2025 - Oct 2026",
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "PostgreSQL",
      "Docker",
      "Unit/Integration Testing",
    ],
  },
];

export function Component() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <m.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="grid gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-16"
      >
        <m.aside
          variants={fadeUp}
          aria-label="Experience guide"
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-widest text-primary-text uppercase">
            <span className="size-1.5 bg-primary" aria-hidden="true" />
            Experience
          </p>
          <h1 className="mt-4 text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            history
          </h1>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            A record of past work
          </p>
        </m.aside>

        <m.section
          variants={fadeUp}
          aria-label="Experience timeline"
          className="min-w-0"
        >
          <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
            <h2 className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              records
            </h2>
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              {placeholderRecords.length} records
            </span>
          </div>

          <ol className="relative mt-5 space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-border sm:before:left-[9px]">
            {placeholderRecords.map((record) => (
              <m.li
                key={record.slot}
                variants={fadeUp}
                className="relative pl-8 sm:pl-11"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-0 flex size-4 items-center justify-center rounded-full border border-border bg-background sm:top-6 sm:size-5"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>

                <article className="rounded-xl border border-dashed border-border bg-surface/60 p-5 sm:p-6">
                  <h3 className="mt-1 text-lg font-medium tracking-tight text-foreground sm:text-xl">
                    {record.company}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                    {record.heading} | {record.period}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
                    {record.description}
                  </p>

                  <div className="mt-5 border-t border-border/70 pt-4">
                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      {record.technologies.length > 0
                        ? "Technologies"
                        : "Technologies placeholder"}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-foreground/80 uppercase">
                      {record.technologies.map((technology, techIndex) => (
                        <li
                          key={technology}
                          className="inline-flex items-baseline gap-2 whitespace-nowrap"
                        >
                          {technology}
                          {techIndex < record.technologies.length - 1 ? (
                            <span className="text-border" aria-hidden="true">
                              /
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </m.li>
            ))}
          </ol>
        </m.section>
      </m.div>
    </div>
  );
}
