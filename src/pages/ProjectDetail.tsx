import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { lazy, Suspense } from "react"
import { Link, useParams } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getProjectBySlug } from "@/content/projects"

const ArchitectureDiagram = lazy(
  () => import("@/components/projects/architecture-diagram"),
)

export function Component() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Project not found
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">
          That case study does not exist.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The project may have moved or the link may be incomplete.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/projects">
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-6">
        <Link to="/projects">
          <ArrowLeft className="size-4" />
          Projects
        </Link>
      </Button>

      <header className="border-b border-border/80 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            {project.index}
          </span>
          <Badge variant="outline">{project.category}</Badge>
          <Badge variant="secondary">{project.status}</Badge>
        </div>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <Badge key={technology} variant="secondary">
              {technology}
            </Badge>
          ))}
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-medium text-foreground">
              Engineering contributions
            </h2>
            <ul className="mt-4 space-y-3">
              {project.contributions.map((contribution) => (
                <li key={contribution} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  {contribution}
                </li>
              ))}
            </ul>
          </section>

          {project.highlights && project.highlights.length > 0 ? (
            <section>
              <h2 className="text-lg font-medium text-foreground">
                Selected features
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-lg border border-border/80 bg-surface px-3 py-2 text-sm text-muted-foreground"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.architecture ? (
            <section>
              <h2 className="text-lg font-medium text-foreground">
                System architecture
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {project.architecture.note}
              </p>
              <div className="mt-4">
                <Suspense
                  fallback={
                    <div className="h-[480px] animate-pulse rounded-xl border border-border bg-muted" />
                  }
                >
                  <ArchitectureDiagram architecture={project.architecture} />
                </Suspense>
              </div>
            </section>
          ) : null}
        </div>

        <aside>
          <Card size="sm">
            <CardHeader>
              <CardTitle>Case study notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-5 text-muted-foreground">
              <p>
                Project details on this page are placeholders. Replace them
                with accurate case study content.
              </p>
              <p>
                Only publish architecture or performance information you can
                share publicly.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}
