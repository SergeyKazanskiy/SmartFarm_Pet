"use client";

import { ChevronDownIcon, ChevronRightIcon } from "../../../components/icons";
import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { useLibraryState } from "../../../stores/useLibraryState";
import { useLibraryData } from "../../../stores/useLibraryData";
import { ShelfTitleSelect } from "./ShelfTitleSelect";
import { SHELF_HEADER_BG_IMAGE, shelfHeaderClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Шапка полки: шеврон сворачивания, название (клик → dropdown), sticky-поведение.
 */

interface Props {
  bookshelfId: string;       // ID шкафа
  shelfId: string;           // ID полки
  title: string;             // Локализованное название
  collapsed: boolean;        // Свёрнута ли
  onToggle: () => void;      // Клик по шеврону
}

export function ShelfHeader({ bookshelfId, shelfId, title, collapsed, onToggle }: Props) {
  const labels = useLibraryLabels();
  const openShelfTitle = useLibraryState((s) => s.openShelfTitle);
  const target = useLibraryState((s) => s.shelfTitleTarget);
  const closeShelfTitle = useLibraryState((s) => s.closeShelfTitle);
  const isOpen = target?.bookshelfId === bookshelfId && target?.shelfId === shelfId;

  return (
    <div
      className={cn(shelfHeaderClasses, "relative")}
      style={{ backgroundImage: SHELF_HEADER_BG_IMAGE, backgroundSize: "cover" }}
    >
      {/* Шеврон сворачивания */}
      <button
        type="button"
        aria-label={collapsed ? labels.shelfExpand : labels.shelfCollapse}
        onClick={onToggle}
        className="flex items-center justify-center w-5 h-5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent"
      >
        {collapsed ? (
          <ChevronRightIcon className="w-3.5 h-3.5" />
        ) : (
          <ChevronDownIcon className="w-3.5 h-3.5" />
        )}
      </button>

      {/* Название — кнопка для dropdown */}
      <button
        type="button"
        onClick={() => (isOpen ? closeShelfTitle() : openShelfTitle({ bookshelfId, shelfId }))}
        className="text-xs font-[var(--font-weight-medium)] text-foreground hover:underline"
      >
        {title}
      </button>

      {/* Dropdown выбора названия */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-1">
          <ShelfTitleSelect bookshelfId={bookshelfId} shelfId={shelfId} />
        </div>
      )}
    </div>
  );
}