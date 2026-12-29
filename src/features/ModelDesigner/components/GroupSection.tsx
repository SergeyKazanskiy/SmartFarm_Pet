"use client";

import { useMemo, useState } from "react";
import {
  Background,
  ReactFlow,
  type Connection,
  type Edge,
  type Node,
  type OnNodesChange,
} from "@xyflow/react";
import { useModelDesignerData } from "../stores/useModelDesignerData";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import {
  connectFields,
  pasteTableAsChild,
  renameGroup,
  toggleGroupCollapsed,
} from "../stores/actions";
import { TableNode } from "./TableNode";
import { InlineRenameInput } from "./InlineRenameInput";
import { ChevronDownIcon, ChevronRightIcon, DotsVerticalIcon } from "./icons";
import { useTranslations } from "../hooks/useTranslations";
import { fitGroupToTables } from "../stores/actions/schema.helpers";
import {
  HANDLE_SOURCE_PREFIX,
  HANDLE_TARGET_PREFIX,
  NODE_TYPE_TABLE,
} from "../types/constants";
import type { FlowTableNode, SchemaGroup } from "../types/models";
import { cn } from "@/utils/cn";

const nodeTypes = {
  [NODE_TYPE_TABLE]: TableNode,
}; // Реестр ноды таблицы для холста группы

/**
 * Секция группы: сворачивается по клику на шапку, не сжимается при добавлении других групп.
 */

interface Props {
  group: SchemaGroup; // Данные группы
}

export function GroupSection({ group }: Props) {
  const { str } = useTranslations();
  const groups = useModelDesignerData((s) => s.groups);
  const tables = useModelDesignerData((s) => s.tables);
  const edges = useModelDesignerData((s) => s.edges);
  const setGroups = useModelDesignerData((s) => s.setGroups);
  const setTables = useModelDesignerData((s) => s.setTables);

  const mode = useModelDesignerState((s) => s.mode);
  const clipboard = useModelDesignerState((s) => s.clipboard);
  const openMenu = useModelDesignerState((s) => s.openMenu);
  const closeMenu = useModelDesignerState((s) => s.closeMenu);
  const renameTarget = useModelDesignerState((s) => s.renameTarget);
  const stopRename = useModelDesignerState((s) => s.stopRename);
  const setSelection = useModelDesignerState((s) => s.setSelection);

  const [headerHovered, setHeaderHovered] = useState(false); // Наведение на шапку группы

  const canEdit = mode === "edit";
  const isRenaming = renameTarget?.kind === "group" && renameTarget.id === group.id;

  const groupTables = useMemo(
    () => tables.filter((t) => t.parentId === group.id),
    [tables, group.id],
  );

  const nodes = useMemo<FlowTableNode[]>(
    () =>
      groupTables.map((t) => ({
        id: t.id,
        type: NODE_TYPE_TABLE,
        position: t.position,
        data: t.data,
        draggable: canEdit,
      })),
    [groupTables, canEdit],
  );

  const groupTableIds = useMemo(() => new Set(groupTables.map((t) => t.id)), [groupTables]);

  const flowEdges = useMemo<Edge[]>(
    () =>
      edges
        .filter((e) => groupTableIds.has(e.source) && groupTableIds.has(e.target))
        .map((e) => ({
          id: e.id,
          source: e.source,
          sourceHandle: `${HANDLE_SOURCE_PREFIX}${e.sourceHandle}`,
          target: e.target,
          targetHandle: `${HANDLE_TARGET_PREFIX}${e.targetHandle}`,
        })),
    [edges, groupTableIds],
  );

  const handleNodesChange: OnNodesChange<Node> = (changes) => {
    if (!canEdit) return;
    const changeList = Array.isArray(changes)
      ? changes
      : Object.values(changes ?? {});
    const posMap = new Map<string, { x: number; y: number }>();

    for (const change of changeList) {
      if (
        change &&
        typeof change === "object" &&
        "type" in change &&
        change.type === "position" &&
        "position" in change &&
        change.position
      ) {
        posMap.set(change.id, change.position);
      }
    }

    if (posMap.size === 0) return;

    const nextTables = tables.map((t) =>
      posMap.has(t.id) ? { ...t, position: posMap.get(t.id)! } : t,
    );
    setTables(nextTables);

    const updatedGroupTables = nextTables.filter((t) => t.parentId === group.id);
    setGroups(
      groups.map((g) =>
        g.id === group.id ? fitGroupToTables(g, updatedGroupTables, canEdit) : g,
      ),
    );
  };

  const handleConnect = (connection: Connection) => {
    if (!canEdit) return;
    if (!connection.source || !connection.target || !connection.sourceHandle || !connection.targetHandle) return;
    connectFields(
      connection.source,
      connection.sourceHandle.replace(HANDLE_SOURCE_PREFIX, ""),
      connection.target,
      connection.targetHandle.replace(HANDLE_TARGET_PREFIX, ""),
    );
  };

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    openMenu({ kind: "group", id: group.id }, { x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <section
      data-material="glass-frosted"
      className={cn(
        "shrink-0 rounded-[var(--radius-lg)] border border-border",
        "shadow-[var(--shadow-sm)] overflow-hidden",
      )}
    >
      {/* Шапка */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => toggleGroupCollapsed(group.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleGroupCollapsed(group.id);
          }
        }}
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => setHeaderHovered(false)}
        className="flex items-center justify-between gap-sm px-3 py-2 bg-secondary border-b border-border cursor-pointer select-none"
      >
        <div className="flex items-center gap-sm min-w-0">
          <span
            aria-hidden="true"
            className="flex items-center justify-center w-5 h-5 rounded-[var(--radius-xs)] text-icon-active"
          >
            {group.collapsed ? (
              <ChevronRightIcon className="w-4 h-4" />
            ) : (
              <ChevronDownIcon className="w-4 h-4" />
            )}
          </span>

          {isRenaming && canEdit ? (
            <div onClick={(e) => e.stopPropagation()}>
              <InlineRenameInput
                value={group.title}
                className="text-sm font-[var(--font-weight-semibold)]"
                onCommit={(title) => {
                  renameGroup(group.id, title);
                  stopRename();
                }}
                onCancel={stopRename}
              />
            </div>
          ) : (
            <span className="text-sm font-[var(--font-weight-semibold)] text-secondary-foreground truncate">
              {group.title}
            </span>
          )}
        </div>

        {canEdit && headerHovered && (
          <button
            type="button"
            aria-label={str("group.ariaMenu")}
            data-interactive
            onClick={handleMenuClick}
            className="flex items-center justify-center w-6 h-6 rounded-[var(--radius-sm)] bg-popover text-icon-active border border-border"
          >
            <DotsVerticalIcon className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Тело */}
      <div
        data-collapsed={group.collapsed}
        className="group-collapse-body shrink-0"
      >
        <div className="group-collapse-inner">
          <div
            style={{ width: group.width, height: group.height }}
            className="relative min-w-full shrink-0 bg-background"
          >
            <ReactFlow
              nodes={nodes}
              edges={flowEdges}
              nodeTypes={nodeTypes}
              onNodesChange={handleNodesChange}
              onConnect={handleConnect}
              onNodeClick={(_, node) => {
                closeMenu();
                if (canEdit && clipboard) {
                  pasteTableAsChild(node.id);
                  return;
                }
                setSelection({ kind: "table", tableId: node.id });
              }}
              onPaneClick={() => {
                closeMenu();
                setSelection(null);
              }}
              nodesConnectable={canEdit}
              elementsSelectable
              panOnDrag={false}
              zoomOnScroll={false}
            >
              <Background />
            </ReactFlow>
          </div>
        </div>
      </div>
    </section>
  );
}