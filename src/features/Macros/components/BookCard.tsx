"use client";

import { useState } from "react";
import type { MacroBookData } from "../types";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { DotsVerticalIcon } from "./icons";
import { cn } from "@/utils/cn";

/**
 * Карточка учебника (96×120px).
 * В режиме readOnly (правый шкаф-пикер) скрывает меню и поддерживает выбор.
 */

interface Props {
  book: MacroBookData; // Данные книги
  readOnly?: boolean; // Режим пикера (без меню)
  isSelected?: boolean; // Выбрана ли книга
  isMoving?: boolean; // В режиме перемещения
  onSelect?: () => void; // Клик по книге
  onOpen?: () => void; // Двойной клик — открыть
  onMenuOpen?: (anchor: { x: number; y: number }) => void; // Открыть контекстное меню
  onCancelMove?: () => void; // Отменить перемещение
}

export function BookCard({
  book,
  readOnly = false,
  isSelected = false,
  isMoving = false,
  onSelect,
  onOpen,
  onMenuOpen,
  onCancelMove,
}: Props) {
  const labels = useMacrosLabels();
  const [hover, setHover] = useState(false);

  const handleClick = () => {
    if (isMoving && onCancelMove) {
      onCancelMove();
      return;
    }
    onSelect?.();
  };

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onMenuOpen?.({ x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <div
      role="button"
      tabIndex={0}
      title={book.title}
      aria-label={isMoving ? labels.ariaMoving : book.title}
      onClick={handleClick}
      onDoubleClick={() => {
        if (!readOnly && !isMoving) onOpen?.();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleClick();
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        backgroundColor: book.color,
        color: book.textColor ?? "var(--color-foreground)",
        ["--color-surface" as string]: book.color,
      }}
      className={cn(
        "raised-button relative flex shrink-0 select-none cursor-pointer",
        "w-[96px] h-[120px] rounded-[var(--radius-sm)]",
        "flex-col items-center justify-between p-1.5 text-center",
        "border border-border",
        isSelected && "ring-2 ring-primary shadow-[var(--shadow-md)]",
        isMoving && "ring-2 ring-primary shadow-[var(--shadow-lg)]",
      )}
      data-interactive
    >
      {/* Название */}
      <div className="flex flex-1 items-center justify-center w-full overflow-hidden">
        <span className="text-xs font-[var(--font-weight-medium)] break-words line-clamp-3">
          {book.title}
        </span>
      </div>

      {/* Дата */}
      <div className="text-[11px] opacity-70 shrink-0">{book.createdAt}</div>

      {/* Иконка меню (только на полке макроса, не в шкафу-пикере) */}
      {!readOnly && hover && !isMoving && onMenuOpen && (
        <button
          type="button"
          aria-label={labels.ariaMenu}
          onClick={handleMenuClick}
          className={cn(
            "absolute top-1 right-1 flex items-center justify-center",
            "w-5 h-5 rounded-[var(--radius-sm)] bg-popover text-popover-foreground border border-border",
          )}
        >
          <DotsVerticalIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}