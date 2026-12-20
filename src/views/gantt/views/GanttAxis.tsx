"use client";

/*
Компонент оси недель для графика Ганта.
Принимает общее количество недель и интервал между метками.
Рисует горизонтальную линию с метками по оси X.
*/

interface Props {
  totalWeeks: number;
  tickEvery: number;
}

// Ось недель: метки каждые tickEvery, крайние прижаты к краям.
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
            className="absolute top-1 text-[10px] text-[var(--color-muted-foreground)]"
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