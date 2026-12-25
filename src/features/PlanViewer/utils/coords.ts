// Преобразования координат: экран ↔ мир с учётом preserveAspectRatio="meet".

import type { Viewport } from "../types";

/** Экранные координаты (внутри контейнера, px) → мировые (м). */
export function screenToWorld(
  screenX: number,
  screenY: number,
  rect: { width: number; height: number },
  vp: Viewport,
): { x: number; y: number } {
  const scale = Math.min(rect.width / vp.w, rect.height / vp.h);
  const offsetX = (rect.width - vp.w * scale) / 2;
  const offsetY = (rect.height - vp.h * scale) / 2;
  return {
    x: vp.x + (screenX - offsetX) / scale,
    y: vp.y + (screenY - offsetY) / scale,
  };
}

/** Мировые координаты (м) → экранные (px внутри контейнера). */
export function worldToScreen(
  worldX: number,
  worldY: number,
  rect: { width: number; height: number },
  vp: Viewport,
): { x: number; y: number } {
  const scale = Math.min(rect.width / vp.w, rect.height / vp.h);
  const offsetX = (rect.width - vp.w * scale) / 2;
  const offsetY = (rect.height - vp.h * scale) / 2;
  return {
    x: offsetX + (worldX - vp.x) * scale,
    y: offsetY + (worldY - vp.y) * scale,
  };
}

/** Масштаб (px на 1 мировую единицу). */
export function getScale(
  rect: { width: number; height: number },
  vp: Viewport,
): number {
  return Math.min(rect.width / vp.w, rect.height / vp.h);
}