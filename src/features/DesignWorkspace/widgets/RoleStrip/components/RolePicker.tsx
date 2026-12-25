"use client";

// Выпадающий пикер роли (открывается из RolePlaceholder).
// Показывает список ROLE_DEFS; выбор → добавление роли + закрытие.
// Клик вне — закрыть (ref).

import { useEffect, useRef } from "react";
import type { RoleKey } from "../../../types";
import { ROLE_DEFS } from "../../../types";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { handleAddRole } from "../../../stores/actions/designer.actions";
import { cn } from "@/utils/cn";

/**
 * Пикер роли: список доступных roleKey с цветными точками.
 * Позиционируется по anchor (экран, px).
 */

interface Props {
  anchor: { x: number; y: number }; // Координаты открытия
  onClose: () => void;              // Закрыть пикер
}

export function RolePicker({ anchor, onClose }: Props) {
  const labels = useDesignerLabels();
  const ref = useRef<HTMLDivElement>(null);

  // Клик вне — закрыть
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [onClose]);

  return (
    <div
      ref={ref}
      style={{ position: "fixed", top: anchor.y, left: anchor.x, zIndex: 100 }}
      className={cn(
        "min-w-[160px] p-1 flex flex-col gap-0.5",
        "rounded-[var(--radius-md)] border border-border",
        "bg-popover text-foreground shadow-[var(--shadow-md)]",
      )}
    >
      {ROLE_DEFS.map((def: { key: RoleKey; color: string }) => (
        <button
          key={def.key}
          type="button"
          onClick={() => {
            handleAddRole(def.key);
            onClose();
          }}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 text-left text-sm",
            "rounded-[var(--radius-xs)]",
            "hover:bg-accent hover:text-accent-foreground",
            "transition-colors duration-fast",
          )}
          data-interactive
        >
          {/* Цветная точка роли */}
          <span
            style={{ backgroundColor: def.color }}
            className="w-2.5 h-2.5 rounded-full shrink-0"
          />
          {labels.roleLabel(def.key)}
        </button>
      ))}
    </div>
  );
}