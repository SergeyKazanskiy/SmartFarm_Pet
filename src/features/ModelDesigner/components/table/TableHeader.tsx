"use client";

import { useState } from "react";
import { DotsVerticalIcon } from "../icons";
import { InlineRenameInput } from "../InlineRenameInput";
import { cn } from "@/utils/cn";

/**
 * Шапка таблицы: выбор таблицы по клику, inline-редактирование и кнопка «⋮» по hover.
 */

interface Props {
  title: string; // Заголовок таблицы
  canEdit: boolean; // Разрешено ли редактирование (режим edit)
  isRenaming: boolean; // Активен ли режим переименования
  menuAriaLabel: string; // Подпись кнопки меню
  onSelect: () => void; // Выбор таблицы для панели свойств
  onOpenMenu: (anchor: { x: number; y: number }) => void; // Открыть popup-меню
  onCommitRename: (title: string) => void; // Сохранить новое имя
  onCancelRename: () => void; // Отменить переименование
}

export function TableHeader({ title, canEdit, isRenaming, menuAriaLabel, onSelect, onOpenMenu, onCommitRename, onCancelRename }: Props) {
  const [hovered, setHovered] = useState(false); // Наведение на шапку

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onOpenMenu({ x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center justify-between gap-sm px-3 py-2 border-b border-border bg-secondary rounded-t-[var(--radius-md)] cursor-pointer select-none"
    >
      {/* Шапка */}
      {isRenaming && canEdit ? (
        <InlineRenameInput
          value={title}
          className="w-full text-xs font-[var(--font-weight-semibold)]"
          onCommit={onCommitRename}
          onCancel={onCancelRename}
        />
      ) : (
        <span className="text-xs font-[var(--font-weight-semibold)] text-secondary-foreground truncate">
          {title}
        </span>
      )}

      {/* Меню */}
      {canEdit && hovered && (
        <button
          type="button"
          aria-label={menuAriaLabel}
          data-interactive
          onClick={handleMenuClick}
          className="flex items-center justify-center w-5 h-5 rounded-[var(--radius-xs)] bg-popover text-icon-active border border-border shrink-0"
        >
          <DotsVerticalIcon className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}