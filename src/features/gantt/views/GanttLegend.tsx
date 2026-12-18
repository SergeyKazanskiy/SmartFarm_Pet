"use client";

import type { GanttLifecycle } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/gantt-colors";

/*
Компонент GanttLegend отображает легенду графика Ганта.
* Легенда состоит из цветных линий, штриховки подготовки и ромбика вехи.
* Цвета линий соответствуют жизненным циклам задач.
* Штриховка подготовки отображается как прозрачная полоса с диагональными линиями.
* Ромбик вехи отображается как маленький квадрат, повернутый на 45 градусов.
*/

interface Props {
  lifecycles: GanttLifecycle[];
  labels: GanttLabels;
}

// Легенда: цвета линий, штриховка подготовки, ромбик вехи.
export function GanttLegend({ lifecycles, labels }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--color-border)] px-3 py-2 text-[11px] text-[var(--color-muted-foreground)]">
      {lifecycles.map((l) => (
        <span key={l.id} className="inline-flex items-center gap-1.5">
          <i
            className="h-2.5 w-4 rounded-sm"
            style={{ backgroundColor: GANTT_LIFECYCLE_COLORS[l.id] ?? GANTT_FALLBACK_COLOR }}
          />
          {l.title}
        </span>
      ))}
      <span className="inline-flex items-center gap-1.5">
        <i className="h-2 w-4 rounded-sm border border-[var(--color-muted-foreground)] bg-[repeating-linear-gradient(135deg,var(--color-muted-foreground)_0_2px,transparent_2px_5px)] opacity-60" />
        {labels.legendPrep}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <i className="h-2 w-2 rotate-45 bg-[var(--color-foreground)]" />
        {labels.legendMilestone}
      </span>
    </div>
  );
}