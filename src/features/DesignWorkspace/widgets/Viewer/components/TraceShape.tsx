"use client";

// Трасса на плане: линия, квадратные точки, буквы-метки с ручкой при hover.
// Интерактив: клик по линии/точке — выбор; drag точки — координаты; drag буквы — offset.

import { useRef } from "react";
import type { Trace } from "../../../types";
import {
  TRACE_COLOR_VARS,
  POINT_SIZE_PX,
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

/**
 * Трасса на плане: линия + точки + буквы.
 * - в work: точки и буквы draggable; клик по линии — выбор;
 * - в view: только выбор (подсветка).
 */

interface Props {
  roleId: string;      // ID роли (для actions)
  trace: Trace;        // Трасса
  isSelected: boolean; // Выбрана ли
  isDuplicate: boolean; // Дубликат пары букв (красный)
  selectedPoint?: "start" | "end";
}

export function TraceShape({ roleId, trace, isSelected, isDuplicate, selectedPoint }: Props) {
  const scale = usePlanScale();
  const mode = useDesignerState((s) => s.mode);
  const canEdit = mode === "work";

  const draggingPointRef = useRef<"start" | "end" | null>(null);

  const color = isDuplicate
    ? "var(--color-indicator-danger)"
    : TRACE_COLOR_VARS[trace.colorIndex] ?? TRACE_COLOR_VARS[0];

  // Экранные размеры → мировые
  const pointSize = POINT_SIZE_PX / scale;
  const HIGHLIGHT_SIZE_PX = 10; // Размер подсвеченного квадрата (px экран)
  const highlightSize = HIGHLIGHT_SIZE_PX / scale;

  const labelFontSize = LABEL_FONT_SIZE_PX / scale;
  const labelPadding = LABEL_PADDING_PX / scale;
  const handleSize = LABEL_HANDLE_SIZE_PX / scale;
  const labelW = labelFontSize * 1.2 + labelPadding * 2;
  const labelH = labelFontSize + labelPadding * 2;

  const startLabelX = trace.startX + trace.startLabelOffsetX;
  const startLabelY = trace.startY + trace.startLabelOffsetY;
  const endLabelX = trace.endX + trace.endLabelOffsetX;
  const endLabelY = trace.endY + trace.endLabelOffsetY;

  // ─── Клик по точке + drag ───
  const onPointDown =
    (which: "start" | "end") => (e: React.PointerEvent<SVGRectElement>) => {
      if (!canEdit) {
        e.stopPropagation();
        handleSelectTrace(trace.id);
        return;
      }
      e.stopPropagation();
      handleSelectTrace(trace.id);
      draggingPointRef.current = which;
      e.currentTarget.setPointerCapture(e.pointerId);
    };

  const onPointMove = (e: React.PointerEvent<SVGRectElement>) => {
    if (!draggingPointRef.current) return;
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const vp = useDesignerState.getState().viewport;
    const world = screenToWorld(e.clientX - rect.left, e.clientY - rect.top, rect, vp);
    handleDragPointTo(roleId, trace.id, draggingPointRef.current, world.x, world.y);
  };

  const onPointUp = (e: React.PointerEvent<SVGRectElement>) => {
    if (!draggingPointRef.current) return;
    draggingPointRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // ─── Drag буквы ───
  const onLabelDown =
    (which: "start" | "end") => (e: React.PointerEvent<SVGGElement>) => {
      if (!canEdit) {
        e.stopPropagation();
        handleSelectTrace(trace.id);
        return;
      }
      e.stopPropagation();
      handleSelectTrace(trace.id);
      e.currentTarget.setPointerCapture(e.pointerId);
    };

  const onLabelMove =
    (which: "start" | "end") => (e: React.PointerEvent<SVGGElement>) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const svg = e.currentTarget.ownerSVGElement;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const vp = useDesignerState.getState().viewport;
      const world = screenToWorld(e.clientX - rect.left, e.clientY - rect.top, rect, vp);
      handleDragLabelTo(roleId, trace.id, which, world.x, world.y);
    };

  const onLabelUp = (e: React.PointerEvent<SVGGElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // ─── Отрисовка буквы ───
  const renderLabel = (which: "start" | "end", letter: string, x: number, y: number) => (
    <g
      transform={`translate(${x} ${y})`}
      onPointerDown={onLabelDown(which)}
      onPointerMove={onLabelMove(which)}
      onPointerUp={onLabelUp}
      style={{ cursor: canEdit ? "grab" : "pointer" }}
      className="group"
    >
      {/* Прямоугольник с фоном темы */}
      <rect
        x={-labelW / 2}
        y={-labelH / 2}
        width={labelW}
        height={labelH}
        fill="var(--color-background)"
        stroke="var(--color-border)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        rx={2 / scale}
      />
      {/* Текст буквы */}
      <text
        x={0}
        y={0}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--color-foreground)"
        fontSize={labelFontSize}
        style={{ fontWeight: "var(--font-weight-medium)" }}
      >
        {letter || "·"}
      </text>
      {/* Ручка при hover (только canEdit) */}
      {canEdit && (
        <circle
          cx={0}
          cy={0}
          r={handleSize / 2}
          fill="var(--color-primary)"
          opacity={0}
          className="group-hover:opacity-70"
          pointerEvents="none"
        />
      )}
    </g>
  );

  return (
    <g>
      {/* Свечение выбранной */}
      {isSelected && (
        <line
          x1={trace.startX}
          y1={trace.startY}
          x2={trace.endX}
          y2={trace.endY}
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
        x1={trace.startX}
        y1={trace.startY}
        x2={trace.endX}
        y2={trace.endY}
        stroke="transparent"
        strokeWidth={TRACE_STROKE_PX + 8}
        vectorEffect="non-scaling-stroke"
        onPointerDown={(e) => {
          e.stopPropagation();
          handleSelectTrace(trace.id);
        }}
        style={{ cursor: "pointer" }}
      />

      {/* Линия трассы */}
      <line
        x1={trace.startX}
        y1={trace.startY}
        x2={trace.endX}
        y2={trace.endY}
        stroke={color}
        strokeWidth={TRACE_STROKE_PX}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pointerEvents="none"
      />

      {/* Точка начала */}
      <rect
        x={trace.startX - pointSize / 2}
        y={trace.startY - pointSize / 2}
        width={pointSize}
        height={pointSize}
        fill={color}
        onPointerDown={onPointDown("start")}
        onPointerMove={onPointMove}
        onPointerUp={onPointUp}
        style={{ cursor: canEdit ? "grab" : "pointer" }}
      />
      {/* Точка конца */}
      <rect
        x={trace.endX - pointSize / 2}
        y={trace.endY - pointSize / 2}
        width={pointSize}
        height={pointSize}
        fill={color}
        onPointerDown={onPointDown("end")}
        onPointerMove={onPointMove}
        onPointerUp={onPointUp}
        style={{ cursor: canEdit ? "grab" : "pointer" }}
      />

      {/* Подсветка выбранной точки (10px) */}
      {isSelected && selectedPoint === "start" && (
        <rect
          x={trace.startX - highlightSize / 2}
          y={trace.startY - highlightSize / 2}
          width={highlightSize}
          height={highlightSize}
          fill="var(--color-primary)"
          fillOpacity={0.75}
          stroke="var(--color-primary)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          pointerEvents="none"
        />
      )}
      {isSelected && selectedPoint === "end" && (
        <rect
          x={trace.endX - highlightSize / 2}
          y={trace.endY - highlightSize / 2}
          width={highlightSize}
          height={highlightSize}
          fill="var(--color-primary)"
          fillOpacity={0.75}
          stroke="var(--color-primary)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          pointerEvents="none"
        />
      )}

      {/* Буквы */}
      {renderLabel("start", trace.startLetter, startLabelX, startLabelY)}
      {renderLabel("end", trace.endLetter, endLabelX, endLabelY)}
    </g>
  );
}