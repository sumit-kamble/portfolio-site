import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Language 1", "Language 2", "Language 3", "Language 4"],
  },
  {
    title: "Backend Engineering",
    items: ["Framework 1", "Framework 2", "Framework 3", "Framework 4", "Framework 5"],
  },
  {
    title: "Databases and Search",
    items: ["Database 1", "Database 2", "Database 3", "Database 4", "Database 5"],
  },
  {
    title: "AI Engineering",
    items: ["AI Skill 1", "AI Skill 2", "AI Skill 3", "AI Skill 4"],
  },
  {
    title: "Infrastructure and Tools",
    items: ["Tool 1", "Tool 2", "Tool 3", "Tool 4", "Tool 5"],
  },
]

export function Component() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <PageHeader
        eyebrow="Technical stack"
        title="Technologies by engineering domain"
        description="Placeholder overview of technologies grouped by engineering domain. Replace these entries with your actual stack and avoid arbitrary proficiency percentages."
      />

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <Card key={group.title} size="sm">
            <CardHeader>
              <CardDescription className="font-mono tracking-wide uppercase">
                {group.title}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border/80 bg-surface px-2 py-1 text-xs text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="mt-6 max-w-3xl text-xs leading-5 text-muted-foreground">
        All entries on this page are placeholders. Replace them with real
        technologies and mark beginner-level skills honestly where it applies.
      </p>
    </div>
  )
}
