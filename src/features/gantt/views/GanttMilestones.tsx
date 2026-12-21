"use client";

import type { GanttMilestone } from "../types/types";
import type { GanttLabels } from "../types/labels";

/**
 * Нижняя лента вех оплаты: ромбики + накопительный процент.
 */

interface Props {
  milestones: GanttMilestone[]; // вехи оплаты, отсортированные по неделям
  totalWeeks: number; // количество недель в графике, нужно для вычисления позиции ромбика
  labels: GanttLabels; // локализованные подписи для тултипов и префиксов
  onClick?: (m: GanttMilestone) => void; // обработчик клика по ромбику вехи
}

export function GanttMilestones({ milestones, totalWeeks, labels, onClick }: Props) {
  return (
    <div className="relative h-12 border-b border-[var(--color-border)] bg-[var(--color-muted)]/20">
      {milestones.map((m, i) => {
        const isLast = i === milestones.length - 1;
        return (
          <button
            key={m.stageId}
            type="button"
            onClick={onClick ? () => onClick(m) : undefined}
            title={`${labels.milestoneColumnTitle}: ${m.stage.title} — ${m.cumulativePct}%`}
            className="absolute top-0 -translate-x-1/2 cursor-pointer"
            style={{ left: `${(m.week / totalWeeks) * 100}%` }}
          >
            <i
              aria-hidden="true"
              className="block h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[var(--color-foreground)]"
              style={{ marginTop: 6 }}
            />
            <span className="mt-1 block whitespace-nowrap text-2xs text-[var(--color-muted-foreground)]">
              {isLast || m.cumulativePct < 100 ? `${m.cumulativePct}%` : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}