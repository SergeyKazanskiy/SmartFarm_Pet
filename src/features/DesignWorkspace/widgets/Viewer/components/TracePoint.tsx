"use client";

// Точка трассы на плане: маленький квадрат (2px на экране), а в активном
// состоянии — подсвеченный квадрат 10px. Размеры фиксированы на экране
// через usePlanScale (инверсный масштаб).

import { usePlanScale } from "@/features/PlanViewer";

/**
 * Точка трассы. Содержит и обычную 2px-точку, и 10px-подсветку (когда isHighlighted).
 */

interface Props {
  x: number;                                          // X в мировых координатах
  y: number;                                          // Y в мировых координатах
  color: string;                                      // Цвет линии (CSS-переменная)
  isHighlighted: boolean;                             // Активная точка (10px-подсветка)
  canEdit: boolean;                                   // Интерактивна (перетаскивание)
  onSelect: () => void;                               // Клик — выбрать трассу
  onDragStart: (e: React.PointerEvent<SVGRectElement>) => void; // Начало drag
  onDragMove: (e: React.PointerEvent<SVGRectElement>) => void;  // Движение drag
  onDragEnd: (e: React.PointerEvent<SVGRectElement>) => void;   // Конец drag
}

const POINT_SIZE_PX = 2;        // Обычная точка (px экран)
const HIGHLIGHT_SIZE_PX = 10;   // Подсвеченная точка (px экран)

export function TracePoint({
  x, y, color, isHighlighted, canEdit, onSelect, onDragStart, onDragMove, onDragEnd,
}: Props) {
  const scale = usePlanScale();
  const sizePx = isHighlighted ? HIGHLIGHT_SIZE_PX : POINT_SIZE_PX;
  const size = sizePx / scale; // мировые единицы

  return (
    <rect
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
      fill={isHighlighted ? "var(--color-primary)" : color}
      fillOpacity={isHighlighted ? 0.75 : 1}
      stroke={isHighlighted ? "var(--color-primary)" : "none"}
      strokeWidth={isHighlighted ? 2 : 0}
      vectorEffect="non-scaling-stroke"
      onPointerDown={(e) => {
        e.stopPropagation();
        onSelect();
        if (canEdit) onDragStart(e);
      }}
      onPointerMove={onDragMove}
      onPointerUp={onDragEnd}
      onPointerCancel={onDragEnd}
      style={{ cursor: canEdit ? "grab" : "pointer" }}
    />
  );
}