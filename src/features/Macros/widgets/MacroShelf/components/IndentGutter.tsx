"use client";

import type { MacroIndent } from "../../../types";
import { useMacrosLabels } from "../../../hooks/useMacrosLabels";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "../../../components/icons";
import { INDENT_GUTTER_CLASSES } from "../types";
import { cn } from "@/utils/cn";

/**
 * Область шириной 60px под шапкой макроса:
 * - сверху: стрелка вправо/влево (вложить в цикл / вынести из цикла);
 * - снизу: шеврон вниз/вверх (тоггл панели type: высотой 60px).
 */

interface Props {
  indent: MacroIndent; // Текущий сдвиг (0 или 1)
  canIndentRight: boolean; // Доступна ли стрелка вправо
  typePanelOpen: boolean; // Открыта ли панель type:
  onToggleIndent?: () => void; // Сдвинуть влево/вправо
  onToggleTypePanel?: () => void; // Открыть/скрыть панель type:
}

export function IndentGutter({
  indent,
  canIndentRight,
  typePanelOpen,
  onToggleIndent,
  onToggleTypePanel,
}: Props) {
  const labels = useMacrosLabels();

  const isNested = indent === 1;
  const arrowDisabled = !isNested && !canIndentRight;

  return (
    <div className={INDENT_GUTTER_CLASSES}>
      {/* Верхняя иконка: стрелка вправо/влево */}
      <button
        type="button"
        disabled={arrowDisabled}
        aria-label={isNested ? labels.indentLeft : labels.indentRight}
        title={isNested ? labels.indentLeft : labels.indentRight}
        onClick={(e) => {
          e.stopPropagation();
          onToggleIndent?.();
        }}
        className={cn(
          "flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)]",
          "border border-border bg-surface text-foreground",
          "disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer",
          "hover:bg-accent hover:text-accent-foreground",
        )}
        data-interactive={!arrowDisabled ? "" : undefined}
      >
        {isNested ? (
          <ArrowLeftIcon className="w-4 h-4" />
        ) : (
          <ArrowRightIcon className="w-4 h-4" />
        )}
      </button>

      {/* Нижняя иконка: тоггл панели type: (60px) */}
      <button
        type="button"
        aria-label={typePanelOpen ? labels.toggleTypePanelClose : labels.toggleTypePanelOpen}
        title={typePanelOpen ? labels.toggleTypePanelClose : labels.toggleTypePanelOpen}
        onClick={(e) => {
          e.stopPropagation();
          onToggleTypePanel?.();
        }}
        className={cn(
          "flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)]",
          "border border-border bg-surface text-foreground cursor-pointer",
          "hover:bg-accent hover:text-accent-foreground",
        )}
        data-interactive
      >
        {typePanelOpen ? (
          <ChevronUpIcon className="w-4 h-4" />
        ) : (
          <ChevronDownIcon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}