"use client";

// Контекстное меню роли: Назначить, Влево, Вправо, Удалить.
// Позиционируется по menuAnchor (экран, px). Клик вне — закрыть (ref).

import { useEffect, useRef } from "react";
import { useDesignerState } from "../stores/useDesignerState";
import { useDesignerLabels } from "../hooks/useDesignerLabels";
import {
  handleMoveRole,
  handleRemoveRole,
} from "../stores/actions/designer.actions";
import { cn } from "@/utils/cn";

/**
 * Контекстное меню роли (рендерится в index.tsx).
 * Показывает команды: Назначить (заглушка), Влево, Вправо, Удалить.
 */

interface MenuItem {
  label: string;   // Текст пункта
  onClick: () => void; // Обработчик
  danger?: boolean; // Красный (удаление)
}

export function RoleMenu() {
  const labels = useDesignerLabels();
  const targetId = useDesignerState((s) => s.menuTargetRoleId);
  const anchor = useDesignerState((s) => s.menuAnchor);
  const closeMenu = useDesignerState((s) => s.closeRoleMenu);
  const ref = useRef<HTMLDivElement>(null);

  // Клик вне меню — закрыть
  useEffect(() => {
    if (!targetId) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [targetId, closeMenu]);

  if (!targetId || !anchor) return null;

  const items: MenuItem[] = [
    // «Назначить» — заглушка (позже: выбор исполнителя-человека)
    { label: labels.assign, onClick: () => closeMenu() },
    { label: labels.moveLeft, onClick: () => handleMoveRole(targetId, -1) },
    { label: labels.moveRight, onClick: () => handleMoveRole(targetId, 1) },
    { label: labels.delete, onClick: () => handleRemoveRole(targetId), danger: true },
  ];

  return (
    <div
      ref={ref}
      style={{ position: "fixed", top: anchor.y, left: anchor.x, zIndex: 100 }}
      className={cn(
        "min-w-[180px] p-1 flex flex-col gap-0.5",
        "rounded-[var(--radius-md)] border border-border",
        "bg-popover text-foreground shadow-[var(--shadow-md)]",
      )}
    >
      {/* Пункты меню */}
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={item.onClick}
          className={cn(
            "px-3 py-1.5 text-left text-sm rounded-[var(--radius-xs)]",
            "transition-colors duration-fast",
            "hover:bg-accent hover:text-accent-foreground",
            item.danger && "text-indicator-danger",
          )}
          data-interactive
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}