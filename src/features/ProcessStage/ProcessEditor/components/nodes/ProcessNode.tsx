"use client";

import type { Node, NodeProps } from "@xyflow/react";
import type { ProcessNodeData } from "../../utils/treeLayout";
import { NodeShell } from "./NodeShell";
import { useTranslations } from "../../../ProcessShared/hooks/useTranslations";

/**
 * Узел «Процесс» (уровень 0): название + версия + счётчик задач.
 */

type ProcessFlowNode = Node<ProcessNodeData, "process">;

interface Props extends NodeProps<ProcessFlowNode> {}

export function ProcessNode({ data }: Props) {
  const { str } = useTranslations();
  return (
    <NodeShell selected={data.isSelected}>
      <span className="text-2xs text-muted-foreground font-[var(--font-weight-medium)] uppercase tracking-wide">
        {str("editor.node.process")}
      </span>
      <span className="text-sm font-[var(--font-weight-semibold)] truncate">{data.name}</span>
      <span className="text-xs text-muted-foreground truncate">
        v{data.version} · {data.taskCount} {str("editor.node.tasksCount")}
      </span>
    </NodeShell>
  );
}