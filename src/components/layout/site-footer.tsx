import { Link } from "react-router"

import { navItems } from "@/content/navigation"
import { profile } from "@/content/profile"

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-mono tracking-wide uppercase">
          Engineering control center
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="font-mono">© {currentYear} {profile.name}</p>
      </div>
    </footer>
  )
}
