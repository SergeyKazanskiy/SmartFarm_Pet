"use client";

import { useProcessEditorData } from "../stores/useProcessEditorData";
import { useProcessEditorState } from "../stores/useProcessEditorState";
import { selectNode, deselect } from "../stores/actions";
import { treeLayout, type EditorNode } from "../utils/treeLayout";
import { ProcessGraph } from "../widgets/ProcessGraph";
import type { GraphMode } from "../types/types";

/**
 * View графа: подключается к сторам, строит nodes/edges через treeLayout
 * и пробрасывает клики в actions.
 */

interface Props {
  mode: GraphMode;     // Режим (edit/view)
  className?: string;  // Доп. классы
}

export function GraphView({ mode, className }: Props) {
  const template = useProcessEditorData((s) => s.template);
  const selectedNode = useProcessEditorState((s) => s.selectedNode);
  const { nodes, edges } = treeLayout(template, selectedNode);

  const handleNodeClick = (node: EditorNode) => {
    const d = node.data;
    if (d.kind === "process") {
      selectNode({ kind: "process" });
    } else if (d.kind === "task") {
      selectNode({ kind: "task", taskId: d.taskId });
    } else {
      selectNode({ kind: "operation", taskId: d.taskId, opId: d.opId });
    }
  };

  return (
    <ProcessGraph
      nodes={nodes}
      edges={edges}
      mode={mode}
      onNodeClick={handleNodeClick}
      onPaneClick={deselect}
      className={className}
    />
  );
}