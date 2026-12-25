"use client";

// Строка трассы: [цвет-полоска] [старт-селект] - [энд-селект] [сечение-селект]
// Клик по полоске — выбор трассы. Крестик удаления — hover (work).
// Селекты напрямую меняют поля трассы (без выбора трассы).

import type { Trace } from "../../../types";
import { TRACE_COLOR_VARS, TRACE_LETTERS, TRAY_SECTIONS } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import {
  handleSelectTrace,
  handleRemoveTrace,
  handleSetTraceLetter,
  handleSetTraceSection,
} from "../../../stores/actions/designer.actions";
import { Select } from "../../../components/inputs/Select";
import { CloseIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Строка трассы с селектами букв и сечения.
 */

interface Props {
  roleId: string;        // ID роли
  trace: Trace;          // Трасса
  isSelected: boolean;   // Выбрана ли
  isDuplicate: boolean;  // Дубликат по паре букв
}

const LETTER_OPTIONS = [
  { value: "", label: "·" },
  ...TRACE_LETTERS.map((l) => ({ value: l, label: l })),
];

export function TraceRow({ roleId, trace, isSelected, isDuplicate }: Props) {
  const mode = useDesignerState((s) => s.mode);
  const labels = useDesignerLabels();
  const canEdit = mode === "work";

  const color = TRACE_COLOR_VARS[trace.colorIndex] ?? TRACE_COLOR_VARS[0];

  return (
    <div
      className={cn(
        "group relative flex items-center gap-1 px-2 py-1.5",
        "rounded-[var(--radius-sm)] border border-border",
        "bg-surface transition-colors duration-fast",
        isSelected && "border-primary bg-accent/20",
        isDuplicate && "border-indicator-danger",
      )}
    >
      {/* Полоска цвета — единственная хит-зона выбора */}
      <span
        onClick={() => handleSelectTrace(trace.id)}
        style={{ backgroundColor: color }}
        className={cn(
          "w-2 h-5 rounded-[var(--radius-xs)] shrink-0 cursor-pointer",
          isDuplicate && "opacity-70",
        )}
      />

      {/* Буква начала */}
      <div style={{ width: 82 }} className="shrink-0">
        <Select
          label={labels.startLetter}
          value={trace.startLetter}
          options={LETTER_OPTIONS}
          onChange={(v) => handleSetTraceLetter(roleId, trace.id, "start", v)}
          className="!h-6 !px-1 !text-xs"
        />
      </div>

      {/* Тире */}
      <span className={cn("shrink-0 text-xs", isDuplicate ? "text-indicator-danger" : "text-muted-foreground")}>-</span>

      {/* Буква конца */}
      <div style={{ width: 82 }} className="shrink-0">
        <Select
          label={labels.endLetter}
          value={trace.endLetter}
          options={LETTER_OPTIONS}
          onChange={(v) => handleSetTraceLetter(roleId, trace.id, "end", v)}
          className="!h-6 !px-1 !text-xs"
        />
      </div>

      {/* Сечение */}
      <div className="flex-1 min-w-0">
        <Select
          label={labels.section}
          value={trace.sectionKey}
          options={TRAY_SECTIONS.map((s) => ({ value: s.key, label: s.label }))}
          onChange={(v) => handleSetTraceSection(roleId, trace.id, v)}
          className="!h-6 !px-1 !text-xs"
        />
      </div>

      {/* Крестик удаления (work, hover строки) — абсолютно, не сжимает */}
      {canEdit && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleRemoveTrace(roleId, trace.id);
          }}
          className={cn(
            "absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center",
            "invisible group-hover:visible",
            "rounded-[var(--radius-xs)] bg-surface text-muted-foreground",
            "hover:bg-accent hover:text-foreground transition-colors duration-fast",
          )}
          aria-label="Удалить трассу"
        >
          <CloseIcon className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}