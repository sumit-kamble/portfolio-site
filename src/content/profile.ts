import type { ContactLink, FocusArea } from "@/types/portfolio"

export const profile = {
  name: "Your Name",
  role: "Your Role",
  headline: "Your headline goes here.",
  summary:
    "Short professional summary placeholder. Describe your engineering focus, the kinds of systems you build, and the problems you like to solve.",
  focusAreas: [
    {
      title: "Focus Area One",
      description:
        "Short description of an engineering focus area and the kind of work it involves.",
    },
    {
      title: "Focus Area Two",
      description:
        "Short description of a second area of technical focus.",
    },
    {
      title: "Focus Area Three",
      description:
        "Short description of a third area of technical focus.",
    },
  ] satisfies FocusArea[],
  stackHighlights: [
    "Technology 1",
    "Technology 2",
    "Technology 3",
    "Technology 4",
    "Technology 5",
    "Technology 6",
    "Technology 7",
    "Technology 8",
    "Technology 9",
    "Technology 10",
  ],
  contactLinks: [
    { label: "Email", value: "your.email@example.com", href: null },
    { label: "GitHub", value: "github.com/your-username", href: null },
    { label: "LinkedIn", value: "linkedin.com/in/your-username", href: null },
    { label: "Resume", value: "Resume PDF placeholder", href: null },
  ] satisfies ContactLink[],
}
