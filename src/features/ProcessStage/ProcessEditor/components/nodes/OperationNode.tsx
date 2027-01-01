"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import type { OperationNodeData } from "../../utils/treeLayout";
import { NodeShell } from "./NodeShell";

/**
 * Узел «Операция» (уровень 2).
 *
 * Handles:
 *  - top    (target) — от задачи и от зависимостей в той же колонке;
 *  - left   (target) — только если есть cross-task зависимость сюда;
 *  - right  (source) — только если есть cross-task зависимость отсюда;
 *  - bottom (source) — только если не последняя в колонке.
 * Имя — до 2 строк (line-clamp-2).
 */

type OperationFlowNode = Node<OperationNodeData, "operation">;

interface Props extends NodeProps<OperationFlowNode> {}

export function OperationNode({ data }: Props) {
  return (
    <NodeShell selected={data.isSelected}>
      {/* Входящее ребро от задачи / от операции той же колонки */}
      <Handle type="target" position={Position.Top} id="top" />

      {/* Входящее cross-task ребро — только при наличии */}
      {data.hasCrossTaskIn && (
        <Handle type="target" position={Position.Left} id="left" />
      )}

      {/* Исходящее cross-task ребро — только при наличии */}
      {data.hasCrossTaskOut && (
        <Handle type="source" position={Position.Right} id="right" />
      )}

      {/* Исходящее вниз (для same-task зависимостей) — кроме последней */}
      {!data.isLastInColumn && (
        <Handle type="source" position={Position.Bottom} id="bottom" />
      )}

      <span className="text-2xs text-muted-foreground font-[var(--font-weight-medium)] truncate">
        {data.opId}
      </span>
      <span className="text-sm line-clamp-2 leading-tight">{data.name}</span>
    </NodeShell>
  );
}