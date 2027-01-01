"use client";

import { ArrowUpIcon, ArrowDownIcon } from "../../ProcessShared/components/icons";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Кнопки перемещения сущности (задачи или операции) вверх/вниз.
 */

interface Props {
  canUp: boolean;          // Можно ли вверх
  canDown: boolean;        // Можно ли вниз
  onUp: () => void;        // Колбэк вверх
  onDown: () => void;      // Колбэк вниз
  className?: string;      // Доп. классы
}

export function ReorderButtons({ canUp, canDown, onUp, onDown, className }: Props) {
  const { str } = useTranslations();
  return (
    <div className={cn("flex items-center gap-xs", className)}>
      <span className="text-xs text-muted-foreground">{str("editor.panel.move.label")}:</span>
      <button
        type="button"
        disabled={!canUp}
        onClick={onUp}
        title={str("editor.panel.move.up")}
        aria-label={str("editor.panel.move.up")}
        className={cn(
          "p-1 rounded-[var(--radius-sm)] border border-border bg-background text-foreground",
          "hover:border-primary transition-colors",
          !canUp && "opacity-40 cursor-not-allowed",
        )}
      >
        <ArrowUpIcon className="w-[1em] h-[1em] text-xs" />
      </button>
      <button
        type="button"
        disabled={!canDown}
        onClick={onDown}
        title={str("editor.panel.move.down")}
        aria-label={str("editor.panel.move.down")}
        className={cn(
          "p-1 rounded-[var(--radius-sm)] border border-border bg-background text-foreground",
          "hover:border-primary transition-colors",
          !canDown && "opacity-40 cursor-not-allowed",
        )}
      >
        <ArrowDownIcon className="w-[1em] h-[1em] text-xs" />
      </button>
    </div>
  );
}