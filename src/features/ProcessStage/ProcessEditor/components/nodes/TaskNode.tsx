"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import type { TaskNodeData } from "../../utils/treeLayout";
import { NodeShell } from "./NodeShell";
import { useTranslations } from "../../../ProcessShared/hooks/useTranslations";

/**
 * Узел «Задача» (уровень 1).
 * Handles: left (вход от предыдущей задачи), right (выход к следующей),
 *          bottom (выход к операциям).
 */

type TaskFlowNode = Node<TaskNodeData, "task">;

interface Props extends NodeProps<TaskFlowNode> {}

export function TaskNode({ data }: Props) {
  const { str } = useTranslations();
  return (
    <NodeShell selected={data.isSelected}>
      {/* Вход от предыдущей задачи (цепочка задач) */}
      {!data.isFirst && <Handle type="target" position={Position.Left} id="left" />}
      {/* Выход к следующей задаче */}
      {!data.isLast && <Handle type="source" position={Position.Right} id="right" />}
      {/* Выход к операциям */}
      <Handle type="source" position={Position.Bottom} id="bottom" />

      <div className="flex items-center gap-xs">
        <span className="text-xs text-muted-foreground font-[var(--font-weight-medium)] truncate">
          {data.code}
        </span>
        <span className="text-2xs text-muted-foreground ml-auto shrink-0">
          {data.opCount} {str("editor.node.opCount")}
        </span>
      </div>
      <span className="text-sm font-[var(--font-weight-semibold)] truncate">{data.title}</span>
      {data.subtitle && (
        <span className="text-xs text-muted-foreground truncate">{data.subtitle}</span>
      )}
    </NodeShell>
  );
}