"use client";

// Панель инструментов (всегда видна в work): 3 колонки —
// [палитра вертикально] [джойстик] [радио Начало/Конец вертикально].
// Без селектов букв/сечения (переехали в строку трассы).

import type { Trace } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { Joystick } from "./Joystick";
import { ColorPalette } from "./ColorPalette";
import { RadioGroup } from "../../../components/inputs/RadioGroup";
import { cn } from "@/utils/cn";

/**
 * Панель инструментов: палитра, джойстик, переключатель точки.
 */

interface Props {
  trace?: Trace; // Выбранная трасса (если есть)
}

export function EditPanel({ trace }: Props) {
  const labels = useDesignerLabels();
  const selectedPoint = useDesignerState((s) => s.selectedPoint);
  const setSelectedPoint = useDesignerState((s) => s.setSelectedPoint);

  // Нет выбранной трассы — заглушка
  if (!trace) {
    return (
      <div className="border-t border-border bg-surface px-3 py-4 text-center text-xs text-muted-foreground">
        {labels.selectTrace}
      </div>
    );
  }

  return (
    <div className="border-t border-border bg-surface p-2">
      <div className="flex items-stretch gap-2">
        {/* Колонка 1: палитра (узкая, вертикально) */}
        <div className="shrink-0 flex items-center">
          <ColorPalette trace={trace} />
        </div>

        {/* Колонка 2: джойстик */}
        <div className="flex-1 flex items-center justify-center">
          <Joystick />
        </div>

        {/* Колонка 3: радио Начало/Конец (вертикально) */}
        <div className="shrink-0 flex items-center">
          <RadioGroup
            direction="vertical"
            items={[
              { id: "start", label: labels.pointStart },
              { id: "end", label: labels.pointEnd },
            ]}
            selectedValue={selectedPoint}
            onSelect={(v) => setSelectedPoint(v as "start" | "end")}
          />
        </div>
      </div>
    </div>
  );
}