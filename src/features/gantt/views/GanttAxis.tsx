"use client";

/**
 * Ось недель: метки каждые tickEvery, крайние прижаты к краям.
 */

interface Props {
  totalWeeks: number; // Общее количество недель в графике
  tickEvery: number; // Интервал между метками (например, 1, 2, 4 недели)
}

export function GanttAxis({ totalWeeks, tickEvery }: Props) {
  const ticks: number[] = [];
  for (let w = 0; w <= totalWeeks; w += tickEvery) ticks.push(w);

  return (
    <div className="relative h-6 border-b border-[var(--color-border)] bg-[var(--color-muted)]/20">
      {ticks.map((w, i) => {
        const isFirst = i === 0;
        const isLast = i === ticks.length - 1;
        return (
          <span
            key={w}
            className="absolute top-1 text-2xs text-[var(--color-muted-foreground)]"
            style={{
              left: `${(w / totalWeeks) * 100}%`,
              transform: isFirst ? "none" : isLast ? "translateX(-100%)" : "translateX(-50%)",
              paddingLeft: isFirst ? 4 : undefined,
              paddingRight: isLast ? 2 : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
}