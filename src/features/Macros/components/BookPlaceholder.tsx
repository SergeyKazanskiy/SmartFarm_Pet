"use client";

import { PlusIcon } from "./icons";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { cn } from "@/utils/cn";

/**
 * Слот 96×120px: добавление учебника или drop-target при перемещении.
 */

interface Props {
  hasPlus?: boolean; // Показать иконку «+»
  isDropTarget?: boolean; // Подсветка drop-target
  onClick?: () => void; // Клик
}

export function BookPlaceholder({ hasPlus = true, isDropTarget = false, onClick }: Props) {
  const labels = useMacrosLabels();
  const clickable = isDropTarget || hasPlus;

  return (
    <button
      type="button"
      aria-label={isDropTarget ? undefined : labels.ariaAdd}
      disabled={!clickable}
      onClick={onClick}
      className={cn(
        "relative flex shrink-0 items-center justify-center",
        "w-[96px] h-[120px] rounded-[var(--radius-md)]",
        "border border-dashed border-border bg-muted text-muted-foreground",
        "transition-all duration-fast",
        clickable && "cursor-pointer hover:bg-accent hover:text-accent-foreground",
        isDropTarget && "border-primary bg-accent text-accent-foreground",
      )}
      data-interactive={clickable ? "" : undefined}
    >
      {hasPlus && <PlusIcon className="w-8 h-8" />}
    </button>
  );
}