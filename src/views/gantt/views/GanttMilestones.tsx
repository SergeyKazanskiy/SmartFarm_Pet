"use client";

import type { GanttMilestone } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";

/*
Компонент GanttMilestones отображает нижнюю ленту вех оплаты на графике Ганта.
Каждая веха представлена ромбиком и накопительным процентом.
При наведении на ромбик отображается подсказка с названием этапа и накопительным процентом.
Если передан обработчик onClick, то при клике на ромбик вызывается этот обработчик с соответствующей вехой.
*/

interface Props {
  milestones: GanttMilestone[];
  totalWeeks: number;
  labels: GanttLabels;
  onClick?: (m: GanttMilestone) => void;
}

// Нижняя лента вех оплаты: ромбики + накопительный %.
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
            <span className="mt-1 block whitespace-nowrap text-[10px] text-[var(--color-muted-foreground)]">
              {isLast || m.cumulativePct < 100 ? `${m.cumulativePct}%` : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}