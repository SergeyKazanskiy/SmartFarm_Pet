"use client";

import type { MacroBookTarget, MacroIndent, MacroShelfData } from "../types";
import { useMacrosData } from "../stores/useMacrosData";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { canIndentMacro } from "../utils";
import { toggleMacroIndent } from "../stores/actions/macros.actions";
import { MacroShelf } from "../widgets/MacroShelf";
import { cn } from "@/utils/cn";

/**
 * View списка макросов: подключается к хранилищу данных (или получает macros сверху)
 * и рендерит шаги-макросы без глобальной оркестрации фичи.
 */

interface Props {
  label?: string; // Заголовок области
  className?: string; // Доп. классы
  macros?: MacroShelfData[]; // Внешний список макросов (опционально)
  selectedMacroId?: string; // Выбранный макрос
  selectedBookId?: string; // Выбранная книга
  onMacroSelect?: (macroId: string) => void; // Выбор макроса
  onBookSelect?: (target: MacroBookTarget) => void; // Выбор/открытие книги
  onRunMacro?: (macroId: string) => void; // Заглушка запуска макроса
  onIndentChange?: (macroId: string, indent: MacroIndent) => void; // Сдвиг влево/вправо
  onTypePanelToggle?: (macroId: string) => void; // Тоггл панели type:
  onCollapseToggle?: (macroId: string) => void; // Тоггл сворачивания
  onTypeSlotClick?: (macroId: string, bookId: string) => void; // Клик по TypePlaceholder
}

export function MacrosListView({ label, className, macros: externalMacros, selectedMacroId, selectedBookId, onMacroSelect, onBookSelect, onRunMacro, onIndentChange, onTypePanelToggle, onCollapseToggle, onTypeSlotClick }: Props) {
  const labels = useMacrosLabels();
  const storeMacros = useMacrosData((s) => s.macros);
  const toggleCollapseStore = useMacrosData((s) => s.macro_toggleCollapse);
  const toggleTypePanelStore = useMacrosData((s) => s.macro_toggleTypePanel);

  const macros = externalMacros ?? storeMacros;

  return (
    <div className={cn("h-full overflow-y-auto p-3 flex flex-col gap-2.5", className)}>
      {/* Заголовок */}
      {label && (
        <div className="text-sm font-[var(--font-weight-semibold)] text-foreground my-1">
          {label}
        </div>
      )}

      {/* Список шагов-макросов */}
      {macros.length === 0 ? (
        <div className="text-sm text-muted-foreground">{labels.emptyList}</div>
      ) : (
        macros.map((macro, index) => (
          <MacroShelf
            key={macro.id}
            macro={macro}
            canIndentRight={canIndentMacro(macros, index)}
            isSelected={macro.id === selectedMacroId}
            selectedBookId={selectedBookId}
            onSelect={() => onMacroSelect?.(macro.id)}
            onBookSelect={onBookSelect}
            onRun={() => onRunMacro?.(macro.id)}
            onToggleIndent={() => toggleMacroIndent(macro.id, externalMacros, onIndentChange)}
            onToggleCollapse={() =>
              onCollapseToggle ? onCollapseToggle(macro.id) : toggleCollapseStore(macro.id)
            }
            onToggleTypePanel={() =>
              onTypePanelToggle ? onTypePanelToggle(macro.id) : toggleTypePanelStore(macro.id)
            }
            onTypeSlotClick={(bookId) => onTypeSlotClick?.(macro.id, bookId)}
          />
        ))
      )}
    </div>
  );
}