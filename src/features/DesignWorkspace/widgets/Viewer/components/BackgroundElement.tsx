"use client";

// Фоновый элемент плана: прямоугольник (шкаф/щитовая) или линия.

import type { PlanElement } from "../../../types";
import { usePlanScale } from "@/features/PlanViewer";

/**
 * Элемент фонового слоя (не интерактивен; слой-родитель имеет pointer-events: none).
 */

interface Props {
  el: PlanElement; // Элемент плана
}

export function BackgroundElement({ el }: Props) {
  const scale = usePlanScale();

  if (el.kind === "rect") {
    return (
      <g>
        <rect
          x={el.x}
          y={el.y}
          width={el.w}
          height={el.h}
          fill="var(--color-muted)"
          stroke="var(--color-border)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        {el.label && (
          <text
            x={el.x + el.w / 2}
            y={el.y + el.h / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--color-foreground)"
            fontSize={12 / scale}
          >
            {el.label}
          </text>
        )}
      </g>
    );
  }

  return (
    <line
      x1={el.x1}
      y1={el.y1}
      x2={el.x2}
      y2={el.y2}
      stroke={el.color ?? "var(--color-border)"}
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
    />
  );
}