"use client";

// Слой сетки в мировых координатах. Линии — всегда 1px на экране (vector-effect).

import type { Viewport } from "../types";
import { MAX_GRID_LINES } from "../types";

/**
 * Сетка: вертикальные и горизонтальные линии с шагом stepM.
 * При переполнении — не рисуется (защита производительности).
 */

interface Props {
  viewport: Viewport;  // Видимая область
  stepM: number | null; // Шаг сетки (м), null — без сетки
}

export function GridLayer({ viewport, stepM }: Props) {
  if (stepM == null || stepM <= 0) return null;

  // Защита от переполнения
  if (viewport.w / stepM > MAX_GRID_LINES || viewport.h / stepM > MAX_GRID_LINES) {
    return null;
  }

  const startX = Math.floor(viewport.x / stepM) * stepM;
  const endX = viewport.x + viewport.w;
  const xs: number[] = [];
  for (let x = startX; x <= endX; x += stepM) xs.push(x);

  const startY = Math.floor(viewport.y / stepM) * stepM;
  const endY = viewport.y + viewport.h;
  const ys: number[] = [];
  for (let y = startY; y <= endY; y += stepM) ys.push(y);

  return (
    <g pointerEvents="none" aria-hidden="true">
      {/* Вертикали */}
      {xs.map((x) => (
        <line
          key={`v-${x}`}
          x1={x}
          y1={viewport.y}
          x2={x}
          y2={viewport.y + viewport.h}
          stroke="var(--color-border)"
          strokeOpacity={0.4}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {/* Горизонтали */}
      {ys.map((y) => (
        <line
          key={`h-${y}`}
          x1={viewport.x}
          y1={y}
          x2={viewport.x + viewport.w}
          y2={y}
          stroke="var(--color-border)"
          strokeOpacity={0.4}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
}