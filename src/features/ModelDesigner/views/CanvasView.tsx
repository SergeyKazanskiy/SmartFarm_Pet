"use client";

import { useMemo } from "react";
import {
  Background,
  Controls,
  ReactFlow,
  type Connection,
  type Edge,
  type Node,
  type NodeChange,
  type OnNodesChange,
} from "@xyflow/react";
import { useModelDesignerData } from "../stores/useModelDesignerData";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { connectFields, pasteTableAsChild } from "../stores/actions";
import { GroupNode } from "../components/GroupNode";
import { TableNode } from "../components/TableNode";
import { ContextMenu } from "../components/ContextMenu";
import { useTranslations } from "../hooks/useTranslations";
import {
  GROUP_DEFAULT_HEIGHT,
  GROUP_DEFAULT_WIDTH,
  HANDLE_SOURCE_PREFIX,
  HANDLE_TARGET_PREFIX,
  NODE_TYPE_GROUP,
  NODE_TYPE_TABLE,
} from "../types/constants";
import type { FlowGroupNode, FlowTableNode } from "../types/models";

const nodeTypes = {
  [NODE_TYPE_GROUP]: GroupNode,
  [NODE_TYPE_TABLE]: TableNode,
}; // Реестр кастомных нод ReactFlow

/**
 * Главная область конструктора на ReactFlow: группы, таблицы и связи по полям.
 */

interface Props {
  className?: string; // Дополнительные классы контейнера
}

export function CanvasView({ className }: Props) {
  const { str } = useTranslations();
  const groups = useModelDesignerData((s) => s.groups);
  const tables = useModelDesignerData((s) => s.tables);
  const edges = useModelDesignerData((s) => s.edges);
  const setGroups = useModelDesignerData((s) => s.setGroups);
  const setTables = useModelDesignerData((s) => s.setTables);

  const mode = useModelDesignerState((s) => s.mode);
  const clipboard = useModelDesignerState((s) => s.clipboard);
  const closeMenu = useModelDesignerState((s) => s.closeMenu);
  const setSelection = useModelDesignerState((s) => s.setSelection);

  const nodes = useMemo<Node[]>(() => {
    const groupNodes: FlowGroupNode[] = groups.map((g) => ({
      id: g.id,
      type: NODE_TYPE_GROUP,
      position: g.position,
      style: { width: g.width ?? GROUP_DEFAULT_WIDTH, height: g.height ?? GROUP_DEFAULT_HEIGHT },
      data: g.data,
      draggable: mode === "edit",
    }));

    const tableNodes: FlowTableNode[] = tables.map((t) => ({
      id: t.id,
      type: NODE_TYPE_TABLE,
      parentId: t.parentId,
      extent: "parent",
      position: t.position,
      data: t.data,
      draggable: mode === "edit",
    }));

    return [...groupNodes, ...tableNodes];
  }, [groups, tables, mode]);

  const flowEdges = useMemo<Edge[]>(
    () =>
      edges.map((e) => ({
        id: e.id,
        source: e.source,
        sourceHandle: `${HANDLE_SOURCE_PREFIX}${e.sourceHandle}`,
        target: e.target,
        targetHandle: `${HANDLE_TARGET_PREFIX}${e.targetHandle}`,
      })),
    [edges],
  );

  const handleNodesChange: OnNodesChange<Node> = (changes) => {
    if (mode !== "edit") return;

    const changeList = (Array.isArray(changes) ? changes : Object.values(changes)) as NodeChange<Node>[];
    const posMap = new Map<string, { x: number; y: number }>(); // Новые координаты из drag-событий

    for (const change of changeList) {
      if (change.type === "position" && change.position) {
        posMap.set(change.id, change.position);
      }
    }

    if (posMap.size === 0) return;

    setGroups(groups.map((g) => (posMap.has(g.id) ? { ...g, position: posMap.get(g.id)! } : g)));
    setTables(tables.map((t) => (posMap.has(t.id) ? { ...t, position: posMap.get(t.id)! } : t)));
  };

  const handleConnect = (connection: Connection) => {
    if (mode !== "edit") return;
    if (!connection.source || !connection.target || !connection.sourceHandle || !connection.targetHandle) return;
    const sourceFieldId = connection.sourceHandle.replace(HANDLE_SOURCE_PREFIX, "");
    const targetFieldId = connection.targetHandle.replace(HANDLE_TARGET_PREFIX, "");
    connectFields(connection.source, sourceFieldId, connection.target, targetFieldId);
  };

  const handleNodeClick = (_: React.MouseEvent, node: Node) => {
    closeMenu();
    if (node.type === NODE_TYPE_TABLE) {
      if (mode === "edit" && clipboard) {
        pasteTableAsChild(node.id);
        return;
      }
      setSelection({ kind: "table", tableId: node.id });
    }
  };

  return (
    <div
      onClick={() => closeMenu()}
      className={className ?? "relative flex-1 h-full bg-background"}
    >
      {/* Шапка */}
      {mode === "edit" && clipboard && (
        <div className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-[var(--radius-md)] border border-border bg-popover text-xs text-foreground shadow-[var(--shadow-md)]">
          {str("common.cutBanner")}
        </div>
      )}

      {/* Тело */}
      <ReactFlow
        nodes={nodes}
        edges={flowEdges}
        nodeTypes={nodeTypes}
        onNodesChange={handleNodesChange}
        onConnect={handleConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={() => {
          closeMenu();
          setSelection(null);
        }}
        nodesConnectable={mode === "edit"}
        elementsSelectable
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>

      {/* Подвал */}
      <ContextMenu />
    </div>
  );
}