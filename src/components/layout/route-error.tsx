import { isRouteErrorResponse, Link, useRouteError } from "react-router"

import { Button } from "@/components/ui/button"

export function RouteError() {
  const error = useRouteError()

  let title = "Something went wrong"
  let description =
    "An unexpected error occurred while rendering this page. Try reloading or return to the overview."

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    description =
      typeof error.data === "string" && error.data.length > 0
        ? error.data
        : "The requested page could not be loaded."
  } else if (error instanceof Error && error.message.length > 0) {
    description = error.message
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        Route error
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="max-w-xl text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      <Button asChild variant="outline">
        <Link to="/">Return to overview</Link>
      </Button>
    </div>
  )
}
