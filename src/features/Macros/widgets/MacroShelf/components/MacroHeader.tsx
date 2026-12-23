"use client";

import { useMacrosLabels } from "../../../hooks/useMacrosLabels";
import { ChevronDownIcon, ChevronRightIcon, PlayIcon } from "../../../components/icons";
import { MACRO_HEADER_BG_IMAGE, macroHeaderClasses } from "../../../types";
import { cn } from "@/utils/cn";

/**
 * Шапка макроса: сворачивание, название с <для каждого> <привода>, кнопка «Выполнить».
 */

interface Props {
  title: string; // Отформатированное название макроса
  collapsed: boolean; // Свёрнуто ли тело
  onToggleCollapse?: () => void; // Свернуть/развернуть
  onRun?: () => void; // Заглушка запуска
}

export function MacroHeader({ title, collapsed, onToggleCollapse, onRun }: Props) {
  const labels = useMacrosLabels();

  return (
    <div
      className={cn(macroHeaderClasses, "cursor-pointer select-none")}
    //  style={{ backgroundImage: MACRO_HEADER_BG_IMAGE, backgroundSize: "cover" }}
      onClick={onToggleCollapse}
      aria-label={collapsed ? labels.expand : labels.collapse}
    >
      {/* Левая часть: шеврон + название */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="flex items-center justify-center w-5 h-5 text-foreground shrink-0">
          {collapsed ? (
            <ChevronRightIcon className="w-4 h-4" />
          ) : (
            <ChevronDownIcon className="w-4 h-4" />
          )}
        </span>
        <span className="text-sm font-[var(--font-weight-medium)] text-foreground truncate">
          {title}
        </span>
      </div>

      {/* Правый угол: кнопка «Выполнить» */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRun?.();
        }}
        className={cn(
          "raised-button inline-flex items-center gap-1.5 px-3 py-1 shrink-0",
          "text-xs rounded-[var(--radius-sm)] bg-primary text-primary-foreground cursor-pointer",
        )}
        data-interactive
      >
        <PlayIcon className="w-3.5 h-3.5" />
        <span>{labels.run}</span>
      </button>
    </div>
  );
}