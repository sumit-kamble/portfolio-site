import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const experienceChecklist = [
  "Company and job title.",
  "Employment period.",
  "Responsibilities and team context.",
  "Technologies used.",
  "Individual engineering contributions.",
  "Measurable impact, where available.",
]

export function Component() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <PageHeader
        eyebrow="Experience"
        title="Professional engineering history"
        description="A chronological record of professional work, with team achievements clearly separated from individual contributions."
      />

      <Card>
        <CardHeader>
          <CardDescription className="font-mono tracking-wide uppercase">
            Placeholder section
          </CardDescription>
          <CardTitle>Experience entries go here</CardTitle>
          <CardDescription>
            No professional experience entries have been added yet. Replace
            this placeholder with verified roles, responsibilities,
            technologies and contributions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            Each entry should include
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {experienceChecklist.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-border/80 bg-surface px-3 py-2 text-sm text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
