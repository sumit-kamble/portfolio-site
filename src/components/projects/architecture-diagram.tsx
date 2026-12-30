import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react"
import { useMemo } from "react"

import { useTheme } from "@/components/theme/use-theme"
import type { ProjectArchitecture } from "@/types/portfolio"

type ServiceNodeData = {
  label: string
  detail: string
  kind: "service" | "database" | "search"
}

type ServiceNode = Node<ServiceNodeData, "service">

function ServiceNodeCard({ data }: NodeProps<ServiceNode>) {
  return (
    <div className="w-60 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground shadow-sm">
      <Handle
        type="target"
        position={Position.Top}
        className="size-2 border-border bg-primary"
      />
      <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        {data.kind}
      </p>
      <p className="mt-1 text-sm font-medium">{data.label}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{data.detail}</p>
      <Handle
        type="source"
        position={Position.Bottom}
        className="size-2 border-border bg-primary"
      />
    </div>
  )
}

const nodeTypes = {
  service: ServiceNodeCard,
} satisfies NodeTypes

export default function ArchitectureDiagram({
  architecture,
}: {
  architecture: ProjectArchitecture
}) {
  const { resolvedTheme } = useTheme()

  const nodes = useMemo<ServiceNode[]>(
    () =>
      architecture.nodes.map((node) => ({
        id: node.id,
        type: "service",
        position: node.position,
        data: {
          label: node.label,
          detail: node.detail,
          kind: node.kind,
        },
      })),
    [architecture],
  )

  const edges = useMemo<Edge[]>(
    () =>
      architecture.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
      })),
    [architecture],
  )

  return (
    <div className="h-[480px] overflow-hidden rounded-xl border border-border bg-surface">
      <ReactFlow
        defaultNodes={nodes}
        defaultEdges={edges}
        nodeTypes={nodeTypes}
        colorMode={resolvedTheme}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnScroll
        className="[&_.react-flow__attribution]:bg-transparent"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls position="top-right" showInteractive={false} />
      </ReactFlow>
    </div>
  )
}
