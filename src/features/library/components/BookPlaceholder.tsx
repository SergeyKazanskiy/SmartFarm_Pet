"use client";

import { PlusIcon } from "./icons";
import { useLibraryLabels } from "../hooks/useLibraryLabels";
import { cn } from "@/utils/cn";

/**
 * Placeholder-слот размером с книгу (100×120px).
 * - hasPlus=true: кликабелен, открывает конструктор (add target).
 * - isDropTarget=true: в режиме перемещения — drop-target (подсвечен).
 * - hasPlus=false и isDropTarget=false: некликабелен (не используется сейчас).
 */

interface Props {
  hasPlus?: boolean;         // Показать иконку «+»
  isDropTarget?: boolean;    // Режим перемещения — подсветка drop-target
  onClick?: () => void;      // Обработчик клика (add или move)
}

export function BookPlaceholder({ hasPlus = true, isDropTarget = false, onClick }: Props) {
  const labels = useLibraryLabels();
  const clickable = isDropTarget || hasPlus;

  return (
    <button
      type="button"
      aria-label={isDropTarget ? undefined : labels.bookAriaAdd}
      disabled={!clickable}
      onClick={onClick}
      className={cn(
        "relative flex shrink-0 items-center justify-center",
        "w-[100px] h-[120px] rounded-[var(--radius-md)]",
        "border border-dashed border-border bg-muted/40",
        "text-muted-foreground transition-all duration-fast",
        clickable && "cursor-pointer hover:bg-muted/70 hover:text-foreground",
        isDropTarget && "border-primary bg-primary/20 text-primary",
      )}
      data-interactive={clickable ? "" : undefined}
    >
      {hasPlus && <PlusIcon className="w-8 h-8 opacity-50" />}
    </button>
  );
}