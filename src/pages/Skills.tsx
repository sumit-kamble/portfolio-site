import { m } from "motion/react";

import { fadeUp, staggerChildren } from "@/lib/motion";

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Java", "Go", "Python", "JavaScript/TypeScript", "C++", "SQL"],
    placeholder: false,
  },
  {
    title: "Backend Engineering",
    items: [
      "Spring Boot",
      "Quarkus",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "Authentication & Authorization (OAuth2, JWT, OpenID Connect)",
    ],
    placeholder: false,
  },
  {
    title: "Frontend Engineering",
    items: [
      "React",
      "TypeScript",
      "Angular",
      "REST Integration",
      "Responsive Design",
    ],
    placeholder: false,
  },
  {
    title: "Databases & Data Engineering",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Database Design",
      "Query Optimization",
    ],
    placeholder: false,
  },
  {
    title: "Distributed Systems & Architecture",
    items: [
      "System Design",
      "Microservices Architecture",
      "Message Brokers (Kafka, RabbitMQ)",
      "Service Communication",
      "Concurrency",
      "Multithreading",
      "Caching",
    ],
    placeholder: false,
  },
  {
    title: "Systems & Networking",
    items: [
      "TCP/IP",
      "HTTP",
      "Socket Programming",
      "Request Parsing",
      "Connection Management",
      "Concurrency",
    ],
    placeholder: false,
  },
  {
    title: "AI & LLM Engineering",
    items: [
      "LLM Integration",
      "AI Agents",
      "Prompt Engineering",
      "RAG (Retrieval Augmented Generation)",
      "Semantic Search",
    ],
    placeholder: false,
  },
  {
    title: "Testing & Code Quality",
    items: [
      "Unit Testing",
      "Integration Testing",
      "Code Review",
      "Static Analysis",
    ],
    placeholder: false,
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GCP",
      "CI/CD Pipelines",
      "Monitoring & Logging (Prometheus, Grafana)",
    ],
    placeholder: false,
  },
];

const totalEntries = skillGroups.reduce(
  (sum, group) => sum + group.items.length,
  0,
);

function entryLabel(group: (typeof skillGroups)[number]) {
  const count = String(group.items.length).padStart(2, "0");
  if (group.placeholder) {
    return `${count} placeholder${group.items.length === 1 ? "" : "s"}`;
  }
  return `${count} ${group.items.length === 1 ? "entry" : "entries"}`;
}

export function Component() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[40px_minmax(0,1fr)] lg:gap-10">
        <div aria-hidden="true" className="hidden lg:flex lg:justify-center">
          <p className="sticky top-24 flex flex-col items-center gap-4 font-mono text-[10px] tracking-[0.32em] text-muted-foreground uppercase [writing-mode:vertical-rl]">
            <span className="size-1.5 rounded-full bg-primary" />
            Technologies by engineering domain
            <span className="h-14 w-px bg-border" />
          </p>
        </div>

        <m.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="min-w-0"
        >
          <m.header
            variants={fadeUp}
            className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:items-end lg:gap-12"
          >
            <div>
              <p className="font-mono text-[11px] tracking-widest text-primary-text uppercase">
                Skills / Stack index
              </p>
            </div>
            <div className="lg:pb-1">
              <p className="mt-4 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                <span className="text-foreground">
                  {String(skillGroups.length).padStart(2, "0")}
                </span>{" "}
                domains /{" "}
                <span className="text-foreground">
                  {String(totalEntries).padStart(2, "0")}
                </span>{" "}
                entries
              </p>
            </div>
          </m.header>

          <section aria-label="Skill matrix" className="mt-2">
            <div className="hidden grid-cols-[56px_230px_minmax(0,1fr)] gap-6 border-b border-border py-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase md:grid">
              <span>No.</span>
              <span>Domain</span>
              <span>Technologies</span>
            </div>

            {skillGroups.map((group, index) => (
              <m.article
                key={group.title}
                variants={fadeUp}
                className="group grid gap-3 border-b border-border/80 py-6 md:grid-cols-[56px_230px_minmax(0,1fr)] md:gap-6 md:py-7"
              >
                <span className="font-mono text-[11px] tracking-widest text-primary-text md:pt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h2 className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-primary-text">
                    {group.title}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {entryLabel(group)}
                  </p>
                </div>

                <ul className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2 font-mono text-xs tracking-wide text-foreground/85 sm:text-[13px]">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="inline-flex items-baseline gap-2.5"
                    >
                      {item}
                      {itemIndex < group.items.length - 1 ? (
                        <span className="text-border" aria-hidden="true">
                          /
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </m.article>
            ))}
          </section>
        </m.div>
      </div>
    </div>
  );
}
