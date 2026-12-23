"use client";

import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useMacrosState } from "../stores/useMacrosState";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import type { MacroBookTarget } from "../types";
import { cn } from "@/utils/cn";

/**
 * Контекстное меню книги макроса: рендерится в document.body через portal,
 * чтобы внешние transform/scale/динамика страницы не ломали координаты.
 */

interface Props {
  onBookOpen?: (target: MacroBookTarget) => void; // Открыть/редактировать книгу
}

export function MacroMenu({ onBookOpen }: Props) {
  const labels = useMacrosLabels();
  const target = useMacrosState((s) => s.menuTarget);
  const anchor = useMacrosState((s) => s.menuAnchor);
  const closeMenu = useMacrosState((s) => s.closeMenu);
  const startMove = useMacrosState((s) => s.startMove);
  const openPickerReplace = useMacrosState((s) => s.openPickerReplace);
  const openConfirm = useMacrosState((s) => s.openConfirm);

  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  useLayoutEffect(() => {
    if (!target || !anchor) return;
    const menuWidth = 176;
    const menuHeight = 200;
    const pad = 8;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const left = Math.min(Math.max(pad, anchor.x), Math.max(pad, vw - menuWidth - pad));
    const top =
      anchor.y + menuHeight > vh - pad
        ? Math.max(pad, anchor.y - menuHeight - 32)
        : anchor.y;

    setPos({ left, top });
  }, [target, anchor]);

  if (!target || !anchor || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="menu"
      className={cn(
        "fixed z-[9999] min-w-[176px] flex flex-col",
        "rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground",
        "shadow-[var(--shadow-lg)] p-1",
      )}
      style={{ top: pos.top, left: pos.left }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Открыть */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] hover:bg-accent hover:text-accent-foreground cursor-pointer"
        onClick={() => {
          onBookOpen?.(target);
          closeMenu();
        }}
      >
        {labels.menuOpen}
      </button>

      {/* Редактировать */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] hover:bg-accent hover:text-accent-foreground cursor-pointer"
        onClick={() => {
          onBookOpen?.(target);
          closeMenu();
        }}
      >
        {labels.menuEdit}
      </button>

      {/* Переместить */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] hover:bg-accent hover:text-accent-foreground cursor-pointer"
        onClick={() => startMove(target)}
      >
        {labels.menuMove}
      </button>

      {/* Заменить */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] hover:bg-accent hover:text-accent-foreground cursor-pointer"
        onClick={() => {
          if (target.bookId) openPickerReplace(target.macroId, target.bookId);
        }}
      >
        {labels.menuReplace}
      </button>

      {/* Удалить */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-accent cursor-pointer"
        onClick={() => openConfirm(target)}
      >
        {labels.menuDelete}
      </button>
    </div>,
    document.body,
  );
}