"use client";

import { useLibraryState } from "../stores/useLibraryState";
import { useLibraryLabels } from "../hooks/useLibraryLabels";
import { cn } from "@/utils/cn";

/**
 * Popup-меню книги: «Открыть», «Редактировать», «Переместить», «Удалить».
 * Позиционируется по координатам из menuAnchor (fixed поверх всего, z-40).
 */

interface Props {
  className?: string;        // Доп. классы
}

export function BookMenu({ className }: Props) {
  const labels = useLibraryLabels();
  const target = useLibraryState((s) => s.menuTarget);
  const anchor = useLibraryState((s) => s.menuAnchor);
  const openConstructor = useLibraryState((s) => s.openConstructor);
  const openConfirm = useLibraryState((s) => s.openConfirm);
  const startMove = useLibraryState((s) => s.startMove);

  if (!target || !anchor) return null;

  return (
    <div
      role="menu"
      className={cn(
        "fixed z-40 min-w-[160px] flex flex-col",
        "rounded-[var(--radius-md)] border border-border bg-popover",
        "shadow-[var(--shadow-lg)] p-1",
        className,
      )}
      style={{ top: anchor.y, left: anchor.x }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Команда «Открыть» */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground"
        onClick={() => openConstructor("view", target)}
      >
        {labels.bookMenuOpen}
      </button>

      {/* Команда «Редактировать» */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground"
        onClick={() => openConstructor("edit", target)}
      >
        {labels.bookMenuEdit}
      </button>

      {/* Команда «Переместить» */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground"
        onClick={() => startMove(target)}
      >
        {labels.bookMenuMove}
      </button>

      {/* Команда «Удалить» */}
      <button
        type="button"
        role="menuitem"
        className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-accent"
        onClick={() => openConfirm(target)}
      >
        {labels.bookMenuDelete}
      </button>
    </div>
  );
}