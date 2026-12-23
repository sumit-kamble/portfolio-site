import { createBrowserRouter } from "react-router"

import { AppShell } from "@/components/layout/app-shell"
import { RouteError } from "@/components/layout/route-error"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppShell,
    ErrorBoundary: RouteError,
    children: [
      {
        index: true,
        lazy: () => import("@/pages/Overview"),
      },
      {
        path: "projects",
        lazy: () => import("@/pages/Projects"),
      },
      {
        path: "projects/:slug",
        lazy: () => import("@/pages/ProjectDetail"),
      },
      {
        path: "experience",
        lazy: () => import("@/pages/Experience"),
      },
      {
        path: "skills",
        lazy: () => import("@/pages/Skills"),
      },
      {
        path: "contact",
        lazy: () => import("@/pages/Contact"),
      },
      {
        path: "*",
        lazy: () => import("@/pages/NotFound"),
      },
    ],
  },
])
