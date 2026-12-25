"use client";

// Pan/zoom для PlanViewer: wheel (zoom) + drag по фону (pan).
// Контролируемый: viewport — снаружи, изменения — через onViewportChange.

import { useCallback, useEffect, useRef, useState } from "react";
import type { Viewport } from "../types";
import { ZOOM_STEP_FACTOR } from "../types";
import { screenToWorld } from "../utils";

interface UsePanZoomOptions {
  viewport: Viewport;                       // Текущий viewport
  onViewportChange: (v: Viewport) => void;  // Колбэк изменения
  minW: number;                             // Мин. ширина viewBox
  maxW: number;                             // Макс. ширина viewBox
  enabled?: boolean;                        // Включить pan/zoom
}

export function usePanZoom({
  viewport,
  onViewportChange,
  minW,
  maxW,
  enabled = true,
}: UsePanZoomOptions) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const [isPanning, setIsPanning] = useState(false);
  const panStateRef = useRef<{
    startX: number;   // ClientX на старте
    startY: number;   // ClientY на старте
    startVX: number;  // Viewport.x на старте
    startVY: number;  // Viewport.y на старте
  } | null>(null);

  // ─── Колесо: zoom ───
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !enabled) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const vp = viewportRef.current;
      const rect = svg.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;
      const world = screenToWorld(cursorX, cursorY, rect, vp);

      const factor = e.deltaY < 0 ? ZOOM_STEP_FACTOR : 1 / ZOOM_STEP_FACTOR;
      const ratio = vp.h / vp.w;
      const proposedW = vp.w / factor;
      const newW = Math.min(maxW, Math.max(minW, proposedW));
      const newH = newW * ratio;

      const newScale = Math.min(rect.width / newW, rect.height / newH);
      const newOffsetX = (rect.width - newW * newScale) / 2;
      const newOffsetY = (rect.height - newH * newScale) / 2;

      const newVX = world.x - (cursorX - newOffsetX) / newScale;
      const newVY = world.y - (cursorY - newOffsetY) / newScale;

      onViewportChange({ x: newVX, y: newVY, w: newW, h: newH });
    };

    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [enabled, minW, maxW, onViewportChange]);

  // ─── Указатель: pan ───
  const onPointerDown = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!enabled || e.button !== 0) return;
      if (e.target !== e.currentTarget) return; // клик по фону, не по child

      const vp = viewportRef.current;
      panStateRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startVX: vp.x,
        startVY: vp.y,
      };
      setIsPanning(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [enabled],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!panStateRef.current) return;
      const svg = svgRef.current;
      if (!svg) return;

      const rect = svg.getBoundingClientRect();
      const vp = viewportRef.current;
      const scale = Math.min(rect.width / vp.w, rect.height / vp.h);

      const dx = e.clientX - panStateRef.current.startX;
      const dy = e.clientY - panStateRef.current.startY;

      onViewportChange({
        x: panStateRef.current.startVX - dx / scale,
        y: panStateRef.current.startVY - dy / scale,
        w: vp.w,
        h: vp.h,
      });
    },
    [onViewportChange],
  );

  const onPointerUp = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    if (!panStateRef.current) return;
    panStateRef.current = null;
    setIsPanning(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }, []);

  return {
    svgRef,
    isPanning,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };
}