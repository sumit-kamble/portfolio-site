import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"

export function Component() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        404 / Route not found
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
        This page is not part of the workspace.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
        The address may be incorrect, or the page may not have been created yet.
      </p>
      <Button asChild variant="outline" className="mt-6">
        <Link to="/">
          <ArrowLeft className="size-4" />
          Back to overview
        </Link>
      </Button>
    </div>
  )
}
