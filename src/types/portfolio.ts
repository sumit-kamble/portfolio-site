export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  kind: "service" | "database" | "search";
  position: { x: number; y: number };
}

export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface ProjectArchitecture {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  note?: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  development: string[];
  highlights?: string[];
  architecture?: ProjectArchitecture;
  publishedAt?: string;
  repository?: string;
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string | null;
}
