import { ArrowRight } from "lucide-react"
import { Link } from "react-router"

import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { projects } from "@/content/projects"

export function Component() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <PageHeader
        eyebrow="Project explorer"
        title="Systems, services and engineering case studies"
        description="Placeholder project notes covering the problem, architecture, technology choices and engineering contributions. Replace them with your own case studies."
      />

      <div className="grid gap-3 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.slug} className="flex h-full flex-col">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {project.index}
                </span>
                <Badge variant="outline">{project.category}</Badge>
                <Badge variant="secondary" className="ml-auto">
                  {project.status}
                </Badge>
              </div>
              <CardTitle className="text-lg">{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <Badge key={technology} variant="secondary">
                    {technology}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <div className="px-4 pt-4">
              <Button asChild variant="outline" size="sm">
                <Link to={`/projects/${project.slug}`}>
                  Read case study
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
