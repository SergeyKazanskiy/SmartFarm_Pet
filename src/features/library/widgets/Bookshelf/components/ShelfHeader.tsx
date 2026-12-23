"use client";

import { ChevronDownIcon, ChevronRightIcon } from "../../../components/icons";
import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { useLibraryState } from "../../../stores/useLibraryState";
import { ShelfTitleSelect } from "./ShelfTitleSelect";
import { SHELF_HEADER_BG_IMAGE, shelfHeaderClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Шапка полки:
 * - Клик по любой части шапки (шеврон, пустое место) сворачивает/разворачивает полку.
 * - Клик по названию — открывает dropdown выбора названия (stopPropagation).
 * - Курсор при наведении — pointer на всей шапке.
 * - Шеврон — просто иконка (не кнопка), без hover-цвета.
 */

interface Props {
  bookshelfId: string;       // ID шкафа
  shelfId: string;           // ID полки
  title: string;             // Локализованное название
  collapsed: boolean;        // Свёрнута ли
  onToggle: () => void;      // Свернуть/развернуть (вызывается кликом по всей шапке)
}

export function ShelfHeader({ bookshelfId, shelfId, title, collapsed, onToggle }: Props) {
  const labels = useLibraryLabels();
  const openShelfTitle = useLibraryState((s) => s.openShelfTitle);
  const closeShelfTitle = useLibraryState((s) => s.closeShelfTitle);
  const target = useLibraryState((s) => s.shelfTitleTarget);
  const isOpen = target?.bookshelfId === bookshelfId && target?.shelfId === shelfId;

  const handleTitleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // не всплываем до шапки — не сворачиваем
    if (isOpen) closeShelfTitle();
    else openShelfTitle({ bookshelfId, shelfId });
  };

  return (
    <div
      className={cn(shelfHeaderClasses, "relative cursor-pointer select-none")}
      style={{ backgroundImage: SHELF_HEADER_BG_IMAGE, backgroundSize: "cover" }}
      onClick={onToggle}
      aria-label={collapsed ? labels.shelfExpand : labels.shelfCollapse}
    >
      {/* Шеврон — просто иконка; клик всплывёт на контейнер → onToggle */}
      <span
        aria-hidden="true"
        className="flex items-center justify-center w-5 h-5 text-foreground"
      >
        {collapsed ? (
          <ChevronRightIcon className="w-3.5 h-3.5" />
        ) : (
          <ChevronDownIcon className="w-3.5 h-3.5" />
        )}
      </span>

      {/* Название — кнопка dropdown; клик не всплывает */}
      <button
        type="button"
        onClick={handleTitleClick}
        className="text-xs font-[var(--font-weight-medium)] text-foreground hover:underline cursor-pointer"
      >
        {title}
      </button>

      {/* Dropdown выбора названия полки */}
      {isOpen && (
        <div
          className="absolute left-0 top-full mt-1"
          onClick={(e) => e.stopPropagation()}
        >
          <ShelfTitleSelect bookshelfId={bookshelfId} shelfId={shelfId} />
        </div>
      )}
    </div>
  );
}