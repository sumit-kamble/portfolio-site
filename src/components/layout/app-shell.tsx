import { m } from "motion/react"
import { Outlet, ScrollRestoration, useLocation } from "react-router"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"

export function AppShell() {
  const location = useLocation()

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <SiteHeader />

      <m.main
        key={location.pathname}
        id="main-content"
        tabIndex={-1}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex-1 outline-none"
      >
        <Outlet />
      </m.main>

      <SiteFooter />
      <ScrollRestoration />
    </div>
  )
}
