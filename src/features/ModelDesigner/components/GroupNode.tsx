"use client";

import { useState } from "react";
import type { NodeProps } from "@xyflow/react";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { renameGroup } from "../stores/actions";
import { useTranslations } from "../hooks/useTranslations";
import { DotsVerticalIcon } from "./icons";
import { InlineRenameInput } from "./InlineRenameInput";
import type { FlowGroupNode } from "../types/models";
import { cn } from "@/utils/cn";

/**
 * Групповая нода ReactFlow: контейнер для таблиц и связей.
 * В режиме edit по hover показывает кнопку «⋮» с командами «Переименовать», «Создать», «Удалить».
 */

interface Props extends NodeProps<FlowGroupNode> {
  // Наследуем стандартные пропсы ноды ReactFlow для группы
}

export function GroupNode({ id, data }: Props) {
  const { str } = useTranslations();
  const mode = useModelDesignerState((s) => s.mode);
  const openMenu = useModelDesignerState((s) => s.openMenu);
  const renameTarget = useModelDesignerState((s) => s.renameTarget);
  const stopRename = useModelDesignerState((s) => s.stopRename);

  const [hovered, setHovered] = useState(false); // Состояние наведения на группу

  const canEdit = mode === "edit";
  const isRenaming = renameTarget?.kind === "group" && renameTarget.id === id;

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    openMenu({ kind: "group", id }, { x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <div
      data-material="glass-frosted"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "w-full h-full rounded-[var(--radius-lg)] border border-border",
        "shadow-[var(--shadow-sm)] p-3 flex flex-col gap-sm",
      )}
    >
      {/* Шапка */}
      <div className="flex items-center justify-between gap-sm px-2 py-1">
        {isRenaming && canEdit ? (
          <InlineRenameInput
            value={data.title}
            className="text-sm font-[var(--font-weight-semibold)]"
            onCommit={(title) => {
              renameGroup(id, title);
              stopRename();
            }}
            onCancel={stopRename}
          />
        ) : (
          <span className="text-sm font-[var(--font-weight-semibold)] text-foreground select-none">
            {data.title}
          </span>
        )}

        {canEdit && hovered && (
          <button
            type="button"
            aria-label={str("group.ariaMenu")}
            data-interactive
            onClick={handleMenuClick}
            className="flex items-center justify-center w-6 h-6 rounded-[var(--radius-sm)] bg-surface text-icon-active border border-border"
          >
            <DotsVerticalIcon className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Тело */}
      <div className="flex-1" />
    </div>
  );
}