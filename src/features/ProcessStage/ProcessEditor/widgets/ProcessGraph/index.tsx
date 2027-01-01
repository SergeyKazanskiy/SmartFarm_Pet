"use client";

import type { Edge, Node } from "@xyflow/react";
import { ReactFlow, Background, Controls, type NodeTypes } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ProcessNode } from "../../components/nodes/ProcessNode";
import { TaskNode } from "../../components/nodes/TaskNode";
import { OperationNode } from "../../components/nodes/OperationNode";
import type { EditorNode } from "../../utils/treeLayout";
import type { GraphMode } from "../../types/types";
import { GRAPH_CONFIG, NODE_TYPE, ZOOM_LIMITS } from "../../types/constants";

/**
 * Виджет графа: контролируемый ReactFlow с кастомными узлами.
 * Не знает о сторах — принимает nodes/edges и колбэки.
 * Используется и в ProcessEditor, и (позже) в ProcessViewer.
 */

// Регистрация типов узлов (каст из-за разных generic-параметров NodeProps)
const nodeTypes = {
  [NODE_TYPE.process]: ProcessNode,
  [NODE_TYPE.task]: TaskNode,
  [NODE_TYPE.operation]: OperationNode,
} as unknown as NodeTypes;

interface Props {
  nodes: EditorNode[];                     // Узлы (из treeLayout)
  edges: Edge[];                           // Рёбра (из treeLayout)
  mode: GraphMode;                         // Режим (edit/view)
  onNodeClick?: (node: EditorNode) => void; // Клик по узлу
  onPaneClick?: () => void;                 // Клик по фону
  className?: string;                       // Доп. классы
}

export function ProcessGraph({ nodes, edges, mode, onNodeClick, onPaneClick, className }: Props) {
  // В MVP editor-режима мы не используем mode для скрытия «+» —
  // «+» только в шапке и панели. Параметр оставлен под будущий viewer.
  void mode;

  return (
    <div className={className} style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes as Node[]}
        edges={edges}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        //selectNodesOnClick={false}
        elementsSelectable={true}
        fitView
        fitViewOptions={{ padding: GRAPH_CONFIG.fitViewPadding }}
        minZoom={ZOOM_LIMITS.min}
        maxZoom={ZOOM_LIMITS.max}
        proOptions={GRAPH_CONFIG.proOptions}
        onNodeClick={(_e, node) => onNodeClick?.(node as EditorNode)}
        onPaneClick={() => onPaneClick?.()}
      >
        <Background />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}