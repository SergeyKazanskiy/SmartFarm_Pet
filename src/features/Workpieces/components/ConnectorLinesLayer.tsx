"use client";

import { useEffect, useState, type RefObject } from "react";
import { ENTER_DURATION_MS } from "../types";

/**
 * SVG-слой с кубическими кривыми Безье от середин боковых границ
 * центральной кнопки к серединам ближних границ карточек.
 */

interface Props {
  containerRef: RefObject<HTMLDivElement | null>; // Контейнер 2-го уровня
  centerRef: RefObject<HTMLDivElement | null>; // Центральная кнопка категории
  leftCardRefs: RefObject<(HTMLButtonElement | null)[]>; // Рефы левого крыла
  rightCardRefs: RefObject<(HTMLButtonElement | null)[]>; // Рефы правого крыла
  expanded: boolean; // Состояние раскрытия
}

interface CurvePath {
  id: string; // Ключ пути
  d: string; // Команда кубической кривой Безье
}

function buildBezier(x1: number, y1: number, x2: number, y2: number): string {
  const dx = (x2 - x1) * 0.65;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export function ConnectorLinesLayer({
  containerRef,
  centerRef,
  leftCardRefs,
  rightCardRefs,
  expanded,
}: Props) {
  const [paths, setPaths] = useState<CurvePath[]>([]);

  useEffect(() => {
    let rafId = 0;
    let stopAt = 0;

    const measure = (now: number) => {
      const root = containerRef.current;
      const center = centerRef.current;
      if (root && center) {
        const rootRect = root.getBoundingClientRect();
        const cRect = center.getBoundingClientRect();
        const next: CurvePath[] = [];

        const cLeftX = cRect.left - rootRect.left;
        const cLeftY = cRect.top - rootRect.top + cRect.height / 2;

        leftCardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const x2 = r.right - rootRect.left;
          const y2 = r.top - rootRect.top + r.height / 2;
          next.push({ id: `l-${idx}`, d: buildBezier(cLeftX, cLeftY, x2, y2) });
        });

        const cRightX = cRect.right - rootRect.left;
        const cRightY = cRect.top - rootRect.top + cRect.height / 2;

        rightCardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const x2 = r.left - rootRect.left;
          const y2 = r.top - rootRect.top + r.height / 2;
          next.push({ id: `r-${idx}`, d: buildBezier(cRightX, cRightY, x2, y2) });
        });

        setPaths(next);
      }

      if (now < stopAt) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    const startTracking = () => {
      window.cancelAnimationFrame(rafId);
      stopAt = performance.now() + ENTER_DURATION_MS + 150;
      rafId = window.requestAnimationFrame(measure);
    };

    startTracking();
    window.addEventListener("resize", startTracking);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", startTracking);
    };
  }, [containerRef, centerRef, leftCardRefs, rightCardRefs, expanded]);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    >
      {paths.map((p) => (
        <path
          key={p.id}
          d={p.d}
          fill="none"
          stroke="var(--color-primary-foreground)"
          strokeOpacity={expanded ? 0.85 : 0.15}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}