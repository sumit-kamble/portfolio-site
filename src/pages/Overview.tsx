import { ArrowRight, Network, Server, Sparkles } from "lucide-react"
import { m } from "motion/react"
import { Link } from "react-router"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"
import { projects } from "@/content/projects"
import { fadeUp, staggerChildren } from "@/lib/motion"

const focusIcons = [Server, Network, Sparkles]

export function Component() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <m.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start"
      >
        <m.div variants={fadeUp} className="max-w-3xl">
          <Badge variant="outline" className="font-mono tracking-wide uppercase">
            {profile.role}
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            {profile.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/projects">
                Explore projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </m.div>

        <m.div variants={fadeUp}>
          <Card size="sm">
            <CardHeader>
              <CardDescription className="font-mono tracking-wide uppercase">
                At a glance
              </CardDescription>
              <CardTitle>Engineering profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm text-foreground">
                  {profile.focusAreas.map((area) => area.title).join(" · ")}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  Core stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {profile.stackHighlights.slice(0, 8).map((technology) => (
                    <Badge key={technology} variant="secondary">
                      {technology}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-border/70 pt-4">
                <span className="size-1.5 rounded-full bg-success" />
                <span className="font-mono text-xs text-muted-foreground">
                  Placeholder content
                </span>
              </div>
            </CardContent>
          </Card>
        </m.div>
      </m.div>

      <m.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="mt-14"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Technical focus
            </p>
            <h2 className="mt-1 text-lg font-medium text-foreground">
              Where I work
            </h2>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {profile.focusAreas.map((area, index) => {
            const Icon = focusIcons[index] ?? Server

            return (
              <m.div key={area.title} variants={fadeUp}>
                <Card size="sm" className="h-full">
                  <CardHeader>
                    <Icon className="size-4 text-primary-text" />
                    <CardTitle>{area.title}</CardTitle>
                    <CardDescription>{area.description}</CardDescription>
                  </CardHeader>
                </Card>
              </m.div>
            )
          })}
        </div>
      </m.div>

      <section className="mt-14">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Selected work
            </p>
            <h2 className="mt-1 text-lg font-medium text-foreground">
              Featured projects
            </h2>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/projects">
              All projects
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Card key={project.slug} size="sm" className="flex h-full flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {project.index}
                  </span>
                  <Badge variant="outline">{project.category}</Badge>
                </div>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((technology) => (
                  <Badge key={technology} variant="secondary">
                    {technology}
                  </Badge>
                ))}
              </CardContent>
              <div className="px-4 pt-3">
                <Button asChild variant="link" size="sm" className="px-0">
                  <Link to={`/projects/${project.slug}`}>
                    Read case study
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-14 grid gap-3 lg:grid-cols-2">
        <Card size="sm">
          <CardHeader>
            <CardDescription className="font-mono tracking-wide uppercase">
              Experience
            </CardDescription>
            <CardTitle>Professional experience</CardTitle>
            <CardDescription>
              Placeholder summary of your professional experience. Replace this
              copy with roles, responsibilities and verified impact.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" size="sm">
              <Link to="/experience">View experience</Link>
            </Button>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription className="font-mono tracking-wide uppercase">
              Stack
            </CardDescription>
            <CardTitle>Tools and technologies</CardTitle>
            <CardDescription>
              Grouped by domain, without arbitrary proficiency percentages.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-1.5">
            {profile.stackHighlights.map((technology) => (
              <Badge key={technology} variant="secondary">
                {technology}
              </Badge>
            ))}
          </CardContent>
          <div className="px-4 pt-3">
            <Button asChild variant="link" size="sm" className="px-0">
              <Link to="/skills">
                Full technical stack
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
