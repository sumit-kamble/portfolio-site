export interface NavItem {
  to: string
  label: string
  end?: boolean
}

export const navItems: NavItem[] = [
  { to: "/", label: "Overview", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
]
