"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { GroupMenuItems } from "./menu/GroupMenuItems";
import { TableMenuItems } from "./menu/TableMenuItems";
import {
  MENU_ESTIMATED_HEIGHT,
  MENU_ESTIMATED_WIDTH,
  MENU_MARGIN,
  MENU_POPUP_CLASS,
} from "../types/constants";
import { cn } from "@/utils/cn";

/**
 * Popup-меню через портал в body, чтобы не зависеть от transform/overflow холста.
 */

interface Props {
  className?: string; // Дополнительные классы контейнера
}

export function ContextMenu({ className }: Props) {
  const mode = useModelDesignerState((s) => s.mode);
  const target = useModelDesignerState((s) => s.menuTarget);
  const anchor = useModelDesignerState((s) => s.menuAnchor);
  const [mounted, setMounted] = useState(false); // Признак клиентского монтирования

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || mode !== "edit" || !target || !anchor) return null;

  const maxLeft = Math.max(MENU_MARGIN, window.innerWidth - MENU_ESTIMATED_WIDTH - MENU_MARGIN);
  const maxTop = Math.max(MENU_MARGIN, window.innerHeight - MENU_ESTIMATED_HEIGHT - MENU_MARGIN);
  const left = Math.min(Math.max(MENU_MARGIN, anchor.x), maxLeft);
  const top = Math.min(Math.max(MENU_MARGIN, anchor.y), maxTop);

  return createPortal(
    <div
      role="menu"
      style={{ top, left }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className={cn(MENU_POPUP_CLASS, className)}
    >
      {target.kind === "group" ? (
        <GroupMenuItems groupId={target.id} />
      ) : (
        <TableMenuItems tableId={target.id} />
      )}
    </div>,
    document.body,
  );
}