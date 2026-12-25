"use client";

// Placeholder добавления роли (по аналогии с BookPlaceholder).
// Видим только в режиме edit. Клик → родитель открывает пикер roleKey.

import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { PlusIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Кнопка «+» для добавления роли. Клик отдаёт координаты кнопки
 * (низ-лево, экран px) — по ним родитель открывает RolePicker.
 */

interface Props {
  onClick: (anchor: { x: number; y: number }) => void; // Клик → открыть пикер
}

export function RolePlaceholder({ onClick }: Props) {
  const mode = useDesignerState((s) => s.mode);
  const labels = useDesignerLabels();

  if (mode !== "edit") return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        onClick({ x: rect.left, y: rect.bottom + 4 });
      }}
      className={cn(
        "flex shrink-0 items-center justify-center",
        "w-[64px] h-full",
        "rounded-[var(--radius-md)]",
        "border border-dashed border-border",
        "bg-muted/10 text-muted-foreground",
        "hover:bg-muted/40 hover:text-foreground",
        "transition-colors duration-fast cursor-pointer",
      )}
      aria-label={labels.addRole}
      data-interactive
    >
      <PlusIcon className="w-6 h-6" />
    </button>
  );
}