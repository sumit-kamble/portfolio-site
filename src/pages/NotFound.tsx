import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Link, useLocation } from "react-router"

import { Button } from "@/components/ui/button"

export function Component() {
  const { pathname } = useLocation()

  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 opacity-45 [mask-image:linear-gradient(to_left,black,transparent)]"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
            Error 404 / Off the map
          </p>
          <p
            aria-hidden="true"
            className="mt-4 font-mono text-[7.5rem] leading-none font-semibold tracking-[-0.07em] text-primary-text select-none sm:text-[11rem] lg:text-[13rem]"
          >
            404
          </p>
          <div className="mt-6 flex items-center gap-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            <span className="h-px w-12 bg-primary" aria-hidden="true" />
            Route not found
          </div>
        </div>

        <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:border-border lg:pt-0 lg:pl-12">
          <h1 className="text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            This page is not part of the workspace.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
            The address may be incorrect, or the page may not have been created
            yet.
          </p>

          <dl className="mt-8 divide-y divide-border/70 border-y border-border/70 font-mono text-[11px] tracking-wide">
            <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 py-3">
              <dt className="tracking-widest text-muted-foreground uppercase">
                Requested
              </dt>
              <dd className="break-all text-foreground">{pathname}</dd>
            </div>
            <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 py-3">
              <dt className="tracking-widest text-muted-foreground uppercase">
                Status
              </dt>
              <dd className="flex items-center gap-2 text-foreground">
                <span
                  className="size-1.5 rounded-full bg-destructive"
                  aria-hidden="true"
                />
                404 Not found
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="size-4" />
                Back to overview
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/projects">
                Browse projects
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
