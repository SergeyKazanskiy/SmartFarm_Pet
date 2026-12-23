"use client";

import { useMacrosState } from "../stores/useMacrosState";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import type { MacroBookTarget } from "../types";
import { cn } from "@/utils/cn";

/**
 * Контекстное меню книги макроса:
 * Открыть, Редактировать, Переместить, Заменить, Удалить (без «Дублировать»).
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

  if (!target || !anchor) return null;

  return (
    <div
      role="menu"
      className={cn(
        "fixed z-40 min-w-[160px] flex flex-col",
        "rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground",
        "shadow-[var(--shadow-lg)] p-1",
      )}
      style={{ top: anchor.y, left: anchor.x }}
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
    </div>
  );
}