import type { Project } from "@/types/portfolio"

export const projects: Project[] = [
  {
    slug: "project-one",
    index: "001",
    name: "Placeholder Project One",
    category: "Category placeholder",
    description:
      "Short project description placeholder. Summarize the problem, the approach, and what the project does.",
    technologies: [
      "Technology 1",
      "Technology 2",
      "Technology 3",
      "Technology 4",
      "Technology 5",
    ],
    status: "Status placeholder",
    contributions: [
      "Describe a key engineering contribution or responsibility.",
      "Describe another engineering contribution or responsibility.",
      "Describe a technical challenge you addressed.",
      "Describe the approach you took and the trade-offs involved.",
      "Describe a verified improvement or outcome.",
    ],
    architecture: {
      note: "Placeholder architecture overview. Replace the components and relationships with a simplified view that can be shared publicly.",
      nodes: [
        {
          id: "service-a",
          label: "Service A",
          detail: "Primary service responsibility",
          kind: "service",
          position: { x: 220, y: 0 },
        },
        {
          id: "service-b",
          label: "Service B",
          detail: "Supporting service responsibility",
          kind: "service",
          position: { x: 0, y: 180 },
        },
        {
          id: "service-c",
          label: "Service C",
          detail: "Supporting service responsibility",
          kind: "service",
          position: { x: 440, y: 180 },
        },
        {
          id: "database-a",
          label: "Database A",
          detail: "Primary data store",
          kind: "database",
          position: { x: 0, y: 360 },
        },
        {
          id: "search-index",
          label: "Search Index",
          detail: "Search collection",
          kind: "search",
          position: { x: 440, y: 360 },
        },
        {
          id: "database-b",
          label: "Database B",
          detail: "Metadata store",
          kind: "database",
          position: { x: 220, y: 360 },
        },
      ],
      edges: [
        { id: "service-a-service-b", source: "service-a", target: "service-b" },
        { id: "service-a-service-c", source: "service-a", target: "service-c" },
        {
          id: "service-a-database-b",
          source: "service-a",
          target: "database-b",
        },
        {
          id: "service-b-database-a",
          source: "service-b",
          target: "database-a",
        },
        {
          id: "service-c-search-index",
          source: "service-c",
          target: "search-index",
        },
      ],
    },
  },
  {
    slug: "project-two",
    index: "002",
    name: "Placeholder Project Two",
    category: "Category placeholder",
    description:
      "Short project description placeholder. Explain what the project does and the problem it addresses.",
    technologies: [
      "Technology 1",
      "Technology 2",
      "Technology 3",
      "Technology 4",
    ],
    status: "Status placeholder",
    contributions: [
      "Describe a key engineering contribution or responsibility.",
      "Describe another engineering contribution or responsibility.",
      "Describe a technical challenge you addressed.",
    ],
    highlights: [
      "Feature placeholder one.",
      "Feature placeholder two.",
      "Feature placeholder three.",
      "Feature placeholder four.",
    ],
  },
  {
    slug: "project-three",
    index: "003",
    name: "Placeholder Project Three",
    category: "Category placeholder",
    description:
      "Short project description placeholder. Summarize the system design and implementation.",
    technologies: [
      "Technology 1",
      "Technology 2",
      "Technology 3",
      "Technology 4",
    ],
    status: "Status placeholder",
    contributions: [
      "Describe a key engineering contribution or responsibility.",
      "Describe another engineering contribution or responsibility.",
      "Describe a technical challenge you addressed.",
    ],
  },
  {
    slug: "project-four",
    index: "004",
    name: "Placeholder Project Four",
    category: "Category placeholder",
    description:
      "Short project description placeholder. Describe the application and its main capabilities.",
    technologies: [
      "Technology 1",
      "Technology 2",
      "Technology 3",
      "Technology 4",
    ],
    status: "Status placeholder",
    contributions: [
      "Describe a key engineering contribution or responsibility.",
      "Describe another engineering contribution or responsibility.",
      "Describe a technical challenge you addressed.",
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
