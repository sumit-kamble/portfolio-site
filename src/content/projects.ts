import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "case-study-name-1",
    index: "001",
    name: "case study name",
    category: "category placeholder",
    description:
      "description of the case study, highlighting the problem, solution, and impact of the project.",
    technologies: [
      "technology placeholder 1",
      "technology placeholder 2",
      "technology placeholder 3",
    ],
    status: "Status placeholder",
    publishedAt: "date placeholder",
    repository: "link to the repository placeholder",
    contributions: [
      "Contribution placeholder 1",
      "Contribution placeholder 2",
      "Contribution placeholder 3",
    ],
    highlights: [
      "Highlight placeholder 1",
      "Highlight placeholder 2",
      "Highlight placeholder 3",
    ],
  },
  {
    slug: "case-study-name-2",
    index: "002",
    name: "case study name",
    category: "category placeholder",
    description:
      "description of the case study, highlighting the problem, solution, and impact of the project.",
    technologies: [
      "technology placeholder 1",
      "technology placeholder 2",
      "technology placeholder 3",
    ],
    status: "Status placeholder",
    publishedAt: "date placeholder",
    repository: "link to the repository placeholder",
    contributions: [
      "Contribution placeholder 1",
      "Contribution placeholder 2",
      "Contribution placeholder 3",
    ],
    highlights: [
      "Highlight placeholder 1",
      "Highlight placeholder 2",
      "Highlight placeholder 3",
    ],
  },
  {
    slug: "case-study-name-3",
    index: "003",
    name: "case study name",
    category: "category placeholder",
    description:
      "description of the case study, highlighting the problem, solution, and impact of the project.",
    technologies: [
      "technology placeholder 1",
      "technology placeholder 2",
      "technology placeholder 3",
    ],
    status: "Status placeholder",
    publishedAt: "date placeholder",
    repository: "link to the repository placeholder",
    contributions: [
      "Contribution placeholder 1",
      "Contribution placeholder 2",
      "Contribution placeholder 3",
    ],
    highlights: [
      "Highlight placeholder 1",
      "Highlight placeholder 2",
      "Highlight placeholder 3",
    ],
    architecture: {
      note: "note placeholder",
      nodes: [
        {
          id: "node1",
          label: "node 1",
          detail: "Placeholder detail for node 1.",
          kind: "service",
          position: { x: 0, y: 0 },
        },
        {
          id: "node2",
          label: "node 2",
          detail: "Placeholder detail for node 2.",
          kind: "service",
          position: { x: 340, y: 0 },
        },
        {
          id: "node3",
          label: "node 3",
          detail: "Placeholder detail for node 3.",
          kind: "service",
          position: { x: 170, y: 200 },
        },
      ],
      edges: [
        { id: "edge1", source: "node1", target: "node3" },
        { id: "edge2", source: "node2", target: "node3" },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
