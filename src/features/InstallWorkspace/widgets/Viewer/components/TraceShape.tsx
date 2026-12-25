"use client";

// Трасса на плане (read-only): done-стиль (толще + контрастнее), свечение
// выбранной, клик по линии/точке — выбор. Без drag и букв-хендлов.

import type { Trace } from "../../../types";
import {
  TRACE_COLOR_VARS,
  TRACE_STROKE_PX,
  TRACE_STROKE_PX_DONE,
  TRACE_OPACITY_NORMAL,
  TRACE_OPACITY_DONE,
  POINT_SIZE_PX,
  LABEL_FONT_SIZE_PX,
  LABEL_PADDING_PX,
} from "../../../types";
import { usePlanScale } from "@/features/PlanViewer";
import { handleSelectTrace } from "../../../stores/actions/install.actions";

interface Props {
  trace: Trace;
  isSelected: boolean;
}

export function TraceShape({ trace, isSelected }: Props) {
  const scale = usePlanScale();
  const color = TRACE_COLOR_VARS[trace.colorIndex] ?? TRACE_COLOR_VARS[0];

  const strokeWidth = trace.done ? TRACE_STROKE_PX_DONE : TRACE_STROKE_PX;
  const opacity = trace.done ? TRACE_OPACITY_DONE : TRACE_OPACITY_NORMAL;

  const pointSize = POINT_SIZE_PX / scale;
  const labelFontSize = LABEL_FONT_SIZE_PX / scale;
  const labelPadding = LABEL_PADDING_PX / scale;
  const labelW = labelFontSize * 1.2 + labelPadding * 2;
  const labelH = labelFontSize + labelPadding * 2;

  const startLabelX = trace.startX + trace.startLabelOffsetX;
  const startLabelY = trace.startY + trace.startLabelOffsetY;
  const endLabelX = trace.endX + trace.endLabelOffsetX;
  const endLabelY = trace.endY + trace.endLabelOffsetY;

  return (
    <g>
      {/* Свечение выбранной */}
      {isSelected && (
        <line
          x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
          stroke={color}
          strokeWidth={strokeWidth + 4}
          strokeOpacity={0.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pointerEvents="none"
        />
      )}

      {/* Хит-зона */}
      <line
        x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
        stroke="transparent"
        strokeWidth={strokeWidth + 8}
        vectorEffect="non-scaling-stroke"
        onPointerDown={(e) => { e.stopPropagation(); handleSelectTrace(trace.id); }}
        style={{ cursor: "pointer" }}
      />

      {/* Линия */}
      <line
        x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={opacity}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pointerEvents="none"
      />

      {/* Точки */}
      <rect
        x={trace.startX - pointSize / 2} y={trace.startY - pointSize / 2}
        width={pointSize} height={pointSize}
        fill={color} fillOpacity={opacity}
        onPointerDown={(e) => { e.stopPropagation(); handleSelectTrace(trace.id); }}
        style={{ cursor: "pointer" }}
      />
      <rect
        x={trace.endX - pointSize / 2} y={trace.endY - pointSize / 2}
        width={pointSize} height={pointSize}
        fill={color} fillOpacity={opacity}
        onPointerDown={(e) => { e.stopPropagation(); handleSelectTrace(trace.id); }}
        style={{ cursor: "pointer" }}
      />

      {/* Буквы */}
      {[
        { letter: trace.startLetter, x: startLabelX, y: startLabelY },
        { letter: trace.endLetter, x: endLabelX, y: endLabelY },
      ].map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y})`}>
          <rect
            x={-labelW / 2} y={-labelH / 2}
            width={labelW} height={labelH}
            fill="var(--color-background)"
            stroke="var(--color-border)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            rx={2 / scale}
          />
          <text
            x={0} y={0} textAnchor="middle" dominantBaseline="central"
            fill="var(--color-foreground)"
            fontSize={labelFontSize}
            style={{ fontWeight: "var(--font-weight-medium)" }}
          >
            {l.letter || "·"}
          </text>
        </g>
      ))}
    </g>
  );
}