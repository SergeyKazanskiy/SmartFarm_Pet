"use client";

// Трасса на плане: свечение выбранной, хит-зона, линия, две точки (TracePoint),
// буквы-метки. Управляет drag точки и буквы, кликом по линии.

import { useRef } from "react";
import type { Trace } from "../../../types";
import {
  TRACE_COLOR_VARS,
  LABEL_FONT_SIZE_PX,
  LABEL_PADDING_PX,
  LABEL_HANDLE_SIZE_PX,
  TRACE_STROKE_PX,
} from "../../../types";
import { usePlanScale, screenToWorld } from "@/features/PlanViewer";
import { useDesignerState } from "../../../stores/useDesignerState";
import {
  handleSelectTrace,
  handleDragPointTo,
  handleDragLabelTo,
} from "../../../stores/actions/designer.actions";
import { TracePoint } from "./TracePoint";

/**
 * Трасса на плане.
 */

interface Props {
  roleId: string;                     // ID роли
  trace: Trace;                       // Трасса
  isSelected: boolean;                // Выбрана ли
  isDuplicate: boolean;               // Дубликат пары букв (красный)
  selectedPoint?: "start" | "end";    // Активная точка (только для выбранной)
}

export function TraceShape({ roleId, trace, isSelected, isDuplicate, selectedPoint }: Props) {
  const scale = usePlanScale();
  const mode = useDesignerState((s) => s.mode);
  const canEdit = mode === "work";
  const draggingRef = useRef<"start" | "end" | null>(null);

  const color = isDuplicate
    ? "var(--color-indicator-danger)"
    : TRACE_COLOR_VARS[trace.colorIndex] ?? TRACE_COLOR_VARS[0];

  const labelFontSize = LABEL_FONT_SIZE_PX / scale;
  const labelPadding = LABEL_PADDING_PX / scale;
  const handleSize = LABEL_HANDLE_SIZE_PX / scale;
  const labelW = labelFontSize * 1.2 + labelPadding * 2;
  const labelH = labelFontSize + labelPadding * 2;

  const startLabelX = trace.startX + trace.startLabelOffsetX;
  const startLabelY = trace.startY + trace.startLabelOffsetY;
  const endLabelX = trace.endX + trace.endLabelOffsetX;
  const endLabelY = trace.endY + trace.endLabelOffsetY;

  // ─── Drag точки ───
  const makePointHandlers = (which: "start" | "end") => ({
    onDragStart: (e: React.PointerEvent<SVGRectElement>) => {
      draggingRef.current = which;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onDragMove: (e: React.PointerEvent<SVGRectElement>) => {
      if (draggingRef.current !== which) return;
      const svg = e.currentTarget.ownerSVGElement;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const vp = useDesignerState.getState().viewport;
      const world = screenToWorld(e.clientX - rect.left, e.clientY - rect.top, rect, vp);
      handleDragPointTo(roleId, trace.id, which, world.x, world.y);
    },
    onDragEnd: (e: React.PointerEvent<SVGRectElement>) => {
      if (draggingRef.current !== which) return;
      draggingRef.current = null;
      try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
    },
  });

  // ─── Drag буквы ───
  const makeLabelHandlers = (which: "start" | "end") => ({
    onPointerDown: (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      handleSelectTrace(trace.id);
      if (canEdit) e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent<SVGGElement>) => {
      if (!canEdit || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const svg = e.currentTarget.ownerSVGElement;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const vp = useDesignerState.getState().viewport;
      const world = screenToWorld(e.clientX - rect.left, e.clientY - rect.top, rect, vp);
      handleDragLabelTo(roleId, trace.id, which, world.x, world.y);
    },
    onPointerUp: (e: React.PointerEvent<SVGGElement>) => {
      try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
    },
  });

  const renderLabel = (which: "start" | "end", letter: string, x: number, y: number) => {
    const handlers = makeLabelHandlers(which);
    return (
      <g
        transform={`translate(${x} ${y})`}
        {...handlers}
        style={{ cursor: canEdit ? "grab" : "pointer" }}
        className="group"
      >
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
          x={0} y={0}
          textAnchor="middle" dominantBaseline="central"
          fill="var(--color-foreground)"
          fontSize={labelFontSize}
          style={{ fontWeight: "var(--font-weight-medium)" }}
        >
          {letter || "·"}
        </text>
        {canEdit && (
          <circle
            cx={0} cy={0} r={handleSize / 2}
            fill="var(--color-primary)"
            opacity={0}
            className="group-hover:opacity-70"
            pointerEvents="none"
          />
        )}
      </g>
    );
  };

  return (
    <g>
      {/* Свечение выбранной */}
      {isSelected && (
        <line
          x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
          stroke={color}
          strokeWidth={TRACE_STROKE_PX + 4}
          strokeOpacity={0.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pointerEvents="none"
        />
      )}

      {/* Хит-зона (клик по линии) */}
      <line
        x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
        stroke="transparent"
        strokeWidth={TRACE_STROKE_PX + 8}
        vectorEffect="non-scaling-stroke"
        onPointerDown={(e) => { e.stopPropagation(); handleSelectTrace(trace.id); }}
        style={{ cursor: "pointer" }}
      />

      {/* Линия */}
      <line
        x1={trace.startX} y1={trace.startY} x2={trace.endX} y2={trace.endY}
        stroke={color}
        strokeWidth={TRACE_STROKE_PX}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pointerEvents="none"
      />

      {/* Точки (2px, а при активности — 10px-подсветка) */}
      <TracePoint
        x={trace.startX} y={trace.startY}
        color={color}
        isHighlighted={isSelected && selectedPoint === "start"}
        canEdit={canEdit}
        onSelect={() => handleSelectTrace(trace.id)}
        {...makePointHandlers("start")}
      />
      <TracePoint
        x={trace.endX} y={trace.endY}
        color={color}
        isHighlighted={isSelected && selectedPoint === "end"}
        canEdit={canEdit}
        onSelect={() => handleSelectTrace(trace.id)}
        {...makePointHandlers("end")}
      />

      {/* Буквы */}
      {renderLabel("start", trace.startLetter, startLabelX, startLabelY)}
      {renderLabel("end", trace.endLetter, endLabelX, endLabelY)}
    </g>
  );
}