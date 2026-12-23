"use client";

import { useState } from "react";
import type { BookData } from "../types";
import { DotsVerticalIcon } from "./icons";
import { useLibraryLabels } from "../hooks/useLibraryLabels";
import { cn } from "@/utils/cn";

/**
 * Книга: приподнятый прямоугольник 100×120px с названием по центру и датой внизу.
 * На hover появляется иконка меню. В режиме перемещения — подсвечена,
 * клик по ней отменяет перемещение.
 */

interface Props {
  book: BookData;                                       // Данные книги
  isMoving?: boolean;                                   // Книга сейчас в режиме перемещения
  onOpen: () => void;                                   // Двойной клик — открыть просмотр
  onMenuOpen: (anchor: { x: number; y: number }) => void; // Открыть popup-меню в точке (x, y)
  onCancelMove?: () => void;                            // Клик по перемещаемой книге — отмена
}

export function Book({ book, isMoving = false, onOpen, onMenuOpen, onCancelMove }: Props) {
  const labels = useLibraryLabels();
  const [hover, setHover] = useState(false);

  const handleClick = () => {
    if (isMoving && onCancelMove) onCancelMove();
  };

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect(); // Якорь меню — под кнопкой с точками
    onMenuOpen({ x: rect.left, y: rect.bottom + 4 });
  };

  return (
    <div
      role="button"
      tabIndex={0}
      title={book.title}
      aria-label={isMoving ? labels.bookAriaMoving : book.title}
      onClick={handleClick}
      onDoubleClick={() => { if (!isMoving) onOpen(); }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          if (isMoving && onCancelMove) onCancelMove();
          else if (!isMoving) onOpen();
        }
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        backgroundColor: book.color,
        color: " #222",
        //color: book.textColor ?? "var(--color-foreground)",
        // Локально переопределяем цвет «поверхности» для bevel'а .raised-button
        ["--color-surface" as string]: book.color,
      }}
      className={cn(
        "raised-button relative flex shrink-0 select-none cursor-pointer",
        "w-[96px] h-[120px] rounded-[var(--radius-sm)]",
        "flex-col items-center justify-between p-1.5 text-center",
        "border-2 border-double border-black shadow-[0_0_8px_var(--color-shadow)]",
        // Подсветка режима перемещения
        isMoving && "ring-2 ring-primary shadow-[0_0_16px_var(--color-primary)]",
      )}
      data-interactive
    >
      {/* Название с переносами */}
      <div className="flex flex-1 items-center justify-center w-full overflow-hidden">
        <span className="text-xs font-[var(--font-weight-medium)] break-words line-clamp-3">
          {book.title}
        </span>
      </div>

      {/* Дата мелким шрифтом */}
      <div className="text-[11px] opacity-60 shrink-0">
        {book.createdAt}
      </div>

      {/* Иконка меню (по hover, скрываем в режиме перемещения) */}
      {hover && !isMoving && (
        <button
          type="button"
          aria-label={labels.bookAriaMenu}
          onClick={handleMenuClick}
          className={cn(
            "absolute top-1 right-1 flex items-center justify-center",
            "w-5 h-5 rounded-[var(--radius-sm)] bg-background/70 text-foreground",
          )}
        >
          <DotsVerticalIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}