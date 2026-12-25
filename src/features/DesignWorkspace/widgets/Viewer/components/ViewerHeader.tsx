"use client";

// Шапка Viewer: label «Файл» + Select файла (растянут) + Select сетки (справа).

import type { DesignAsset } from "../../../types";
import { GRID_STEPS_CM } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { handleSelectFile, handleSetGridStep } from "../../../stores/actions/designer.actions";
import { Select } from "../../../components/inputs/Select";

/**
 * Верхняя панель Viewer: выбор DXF-файла (слева) и шага сетки (справа).
 */

interface Props {
  asset: DesignAsset; // Объект (для списка файлов)
}

export function ViewerHeader({ asset }: Props) {
  const labels = useDesignerLabels();
  const selectedFileId = useDesignerState((s) => s.selectedFileId);
  const gridStepCm = useDesignerState((s) => s.gridStepCm);

  const fileOptions = asset.files.map((f) => ({
    value: f.id,
    label: f.label ?? f.path,
  }));

  const gridOptions = [
    { value: "", label: labels.gridNone },
    ...GRID_STEPS_CM.map((cm) => ({ value: String(cm), label: `${cm} см` })),
  ];

  return (
    <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
      {/* Файл */}
      <span className="text-xs text-muted-foreground shrink-0">{labels.file}</span>
      <div className="flex-1 min-w-0">
        <Select
          label={labels.file}
          value={selectedFileId ?? ""}
          options={fileOptions}
          onChange={(v) => handleSelectFile(v)}
        />
      </div>

      {/* Сетка */}
      <div className="w-[100px] shrink-0">
        <Select
          label={labels.grid}
          value={gridStepCm == null ? "" : String(gridStepCm)}
          options={gridOptions}
          onChange={(v) => handleSetGridStep(v === "" ? null : Number(v))}
        />
      </div>
    </div>
  );
}