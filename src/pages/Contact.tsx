import { ArrowUpRight } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { profile } from "@/content/profile"

export function Component() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Placeholder contact details are shown below. Replace them with your real, verified contact information and links."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {profile.contactLinks.map((link) => (
          <Card key={link.label} size="sm">
            <CardHeader>
              <CardDescription className="font-mono tracking-wide uppercase">
                {link.label}
              </CardDescription>
              <CardTitle className="text-base">{link.value}</CardTitle>
            </CardHeader>
            <CardContent>
              {link.href ? (
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1 text-sm text-primary-text hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : (
                <Badge variant="outline">Placeholder</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="mt-6 text-xs leading-5 text-muted-foreground">
        These details are placeholders and are not active links yet. Replace
        them with verified contact details before publishing.
      </p>
    </div>
  )
}
