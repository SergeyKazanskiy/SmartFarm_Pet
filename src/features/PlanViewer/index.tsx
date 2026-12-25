"use client";

// Публичный API фичи «PlanViewer»: SVG-полотно с pan/zoom + сетка + контекст масштаба.
// Контролируемый: viewport приходит снаружи, изменения — через onViewportChange.

import { useEffect, useMemo, useState } from "react";
import type { PlanViewerProps } from "./types";
import { DEFAULT_MIN_VIEW_W, DEFAULT_MAX_VIEW_W } from "./types";
import { usePanZoom } from "./hooks/usePanZoom";
import { GridLayer } from "./components/GridLayer";
import { PlanScaleContext } from "./context/PlanScaleContext";
import { cn } from "@/utils/cn";

/**
 * План: SVG с viewBox=viewport, pan/zoom, сетка, контекст масштаба.
 * Дети рендерятся в мировых координатах; 2px-точки используют usePlanScale().
 */

export function PlanViewer({
  viewport,
  onViewportChange,
  gridStepM,
  minW = DEFAULT_MIN_VIEW_W,
  maxW = DEFAULT_MAX_VIEW_W,
  className,
  style,
  children,
}: PlanViewerProps) {
  const { svgRef, isPanning, onPointerDown, onPointerMove, onPointerUp, onPointerCancel } =
    usePanZoom({ viewport, onViewportChange, minW, maxW });

  // ─── Наблюдение за размером контейнера (для scale) ───
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
      }
    });
    obs.observe(svg);
    return () => obs.disconnect();
  }, [svgRef]);

  // Масштаб: px на 1 мировую единицу
  const scale = useMemo(() => {
    if (size.w === 0 || size.h === 0) return 1;
    return Math.min(size.w / viewport.w, size.h / viewport.h);
  }, [size, viewport]);

  return (
    <div style={style} className={cn("relative w-full h-full overflow-hidden", className)}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`${viewport.x} ${viewport.y} ${viewport.w} ${viewport.h}`}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        style={{
          cursor: isPanning ? "grabbing" : "grab",
          touchAction: "none",
          display: "block",
        }}
      >
        <PlanScaleContext.Provider value={scale}>
          {/* Сетка */}
          <GridLayer viewport={viewport} stepM={gridStepM} />
          {/* Оверлеи (дети) */}
          {children}
        </PlanScaleContext.Provider>
      </svg>
    </div>
  );
}

// Реэкспорты
export { usePlanScale } from "./hooks/usePlanScale";
export { screenToWorld, worldToScreen, getScale } from "./utils";
export type { Viewport, PlanViewerProps } from "./types";
export { DEFAULT_MIN_VIEW_W, DEFAULT_MAX_VIEW_W } from "./types";

export default PlanViewer;