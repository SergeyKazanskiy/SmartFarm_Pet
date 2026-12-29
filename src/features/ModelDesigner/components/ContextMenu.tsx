"use client";

import { useModelDesignerState } from "../stores/useModelDesignerState";
import { GroupMenuItems } from "./menu/GroupMenuItems";
import { TableMenuItems } from "./menu/TableMenuItems";
import { MENU_POPUP_CLASS } from "../types/constants";
import { cn } from "@/utils/cn";

/**
 * Контейнер popup-меню: выбирает набор пунктов для группы или таблицы.
 */

interface Props {
  className?: string; // Дополнительные классы контейнера
}

export function ContextMenu({ className }: Props) {
  const mode = useModelDesignerState((s) => s.mode);
  const target = useModelDesignerState((s) => s.menuTarget);
  const anchor = useModelDesignerState((s) => s.menuAnchor);

  if (mode !== "edit" || !target || !anchor) return null;

  return (
    <div
      role="menu"
      style={{ top: anchor.y, left: anchor.x }}
      onMouseDown={(e) => e.stopPropagation()}
      className={cn(MENU_POPUP_CLASS, className)}
    >
      {target.kind === "group" ? (
        <GroupMenuItems groupId={target.id} />
      ) : (
        <TableMenuItems tableId={target.id} />
      )}
    </div>
  );
}