"use client";

import type { MacroShelfWidgetProps } from "./types";
import { useMacrosLabels } from "../../hooks/useMacrosLabels";
import { formatMacroTitle } from "../../utils";
import { MACRO_INDENT_WIDTH_PX } from "../../types";
import { IndentGutter } from "./components/IndentGutter";
import { MacroHeader } from "./components/MacroHeader";
import { MacroBody } from "./components/MacroBody";
import { TypePanel } from "./components/TypePanel";
import { cn } from "@/utils/cn";

/**
 * Виджет шага-макроса:
 * - отступ вложенности (0 или 60px);
 * - шапка с «Выполнить»;
 * - колонка 60px с двумя иконками + тело полки;
 * - опциональная панель type: высотой 60px.
 */

export function MacroShelf({
  macro,
  canIndentRight,
  isSelected = false,
  selectedBookId,
  onSelect,
  onBookSelect,
  onRun,
  onToggleIndent,
  onToggleCollapse,
  onToggleTypePanel,
  onTypeSlotClick,
}: MacroShelfWidgetProps) {
  const labels = useMacrosLabels();
  const title = formatMacroTitle(macro, labels.loopForEach, labels.loopDefaultTarget);

  return (
    <section
      onClick={onSelect}
      style={{ marginLeft: macro.indent * MACRO_INDENT_WIDTH_PX }}
      className={cn(
        "flex flex-col border border-border rounded-[var(--radius-md)]",
        "bg-surface text-foreground shadow-[var(--shadow-sm)] overflow-visible",
        isSelected && "ring-1 ring-primary",
      )}
    >
      {/* Шапка */}
      <MacroHeader
        title={title}
        collapsed={macro.collapsed}
        onToggleCollapse={onToggleCollapse}
        onRun={onRun}
      />

      {/* Основная строка: колонка 60px + тело полки */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: macro.collapsed ? "0fr" : "1fr",
          transition: "grid-template-rows var(--duration-normal) var(--ease-in-out-soft)",
        }}
      >
        <div className="flex min-h-0 overflow-hidden">
          <IndentGutter
            indent={macro.indent}
            canIndentRight={canIndentRight}
            typePanelOpen={macro.typePanelOpen}
            onToggleIndent={onToggleIndent}
            onToggleTypePanel={onToggleTypePanel}
          />

          <div className="flex-1 min-w-0">
            <MacroBody
              macroId={macro.id}
              books={macro.books}
              selectedBookId={selectedBookId}
              onBookSelect={onBookSelect}
            />
          </div>
        </div>
      </div>

      {/* Панель type: высотой 60px */}
      {macro.typePanelOpen && (
        <TypePanel
          books={macro.books}
          selectedBookId={selectedBookId}
          onTypeSlotClick={onTypeSlotClick}
        />
      )}
    </section>
  );
}

export type { MacroShelfWidgetProps };