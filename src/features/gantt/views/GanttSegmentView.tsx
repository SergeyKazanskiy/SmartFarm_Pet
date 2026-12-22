"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { GanttCell, GanttTrack, GanttTrackSegment } from "../types/types";
import type { GanttLabels } from "../types/labels";
import { GanttCellTooltip } from "./GanttCellTooltip";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/colors";
import { cn } from "@/utils/cn";

/**
 * Сегмент полосы (main/prep), нарезанный по этапам.
 *
 * Тултип — локальный (портал в body, position: fixed, ширина 320px),
 * позиционируется НАД сегментом. Общий Tooltip проекта сжимает контент
 * до ширины анкора, поэтому для сегментов он не используется.
 *
 * Кнопке задаём ЯВНЫЕ пиксельные размеры (spanWeeks * weekWidth).
 * Подпись shortLabel — только если сегмент самый длинный в дорожке
 * (showLabel) и достаточно широкий (>= 84px).
 */

const TOOLTIP_WIDTH = 320;

interface Props {
  segment: GanttTrackSegment;
  track: GanttTrack;
  cell: GanttCell | null;
  stageTitle: string;
  totalWeeks: number;
  weekWidth: number;
  selected: boolean;
  labels: GanttLabels;
  /** Вертикальная координата lane внутри строки. Если не задана — фолбэк по kind. */
  top?: number;
  /** Показывать ли подпись shortLabel (только у самого длинного куска дорожки). */
  showLabel?: boolean;
  onClick?: () => void;
}

interface TipState {
  left: number;
  bottom: number;
  width: number;
}

export function GanttSegmentView({
  segment, track, cell, stageTitle, totalWeeks, weekWidth, selected, labels, top, showLabel = false, onClick,
}: Props) {
  const [tip, setTip] = useState<TipState | null>(null);

  const color = GANTT_LIFECYCLE_COLORS[track.lifecycleId] ?? GANTT_FALLBACK_COLOR;
  const isPrep = track.kind === "prep";
  const heightPx = isPrep ? 8 : 20;
  const widthPx = Math.max(1, segment.spanWeeks * weekWidth);
  const weeksLabel = `${segment.startWeek + 1}–${segment.startWeek + segment.spanWeeks} ${labels.weekSuffix}`;

  const computedTop = typeof top === "number" && Number.isFinite(top) ? top : isPrep ? 30 : 6;

  // Подпись: только у самого длинного куска и только если хватает места.
  const labelVisible = showLabel && !isPrep && widthPx >= 84;

  const openTip = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const width = Math.min(TOOLTIP_WIDTH, window.innerWidth - 16);
    const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - width - 8));
    // bottom = расстояние от низа вьюпорта до низа тултипа → тултип стоит на 8px выше сегмента.
    const bottom = window.innerHeight - rect.top + 8;
    setTip({ left, bottom, width });
  };

  const closeTip = () => setTip(null);

  // Закрываем тултип при скролле/ресайзе — чтобы не висел не на месте.
  useEffect(() => {
    if (!tip) return;
    const onScrollOrResize = () => setTip(null);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [tip]);

  return (
    <>
      {/* Внешний absolute-контейнер: позиция + размеры сегмента (px). */}
      <div
        className="absolute"
        style={{
          left: `${(segment.startWeek / totalWeeks) * 100}%`,
          width: widthPx,
          top: computedTop,
          height: heightPx,
        }}
      >
        <button
          type="button"
          onClick={onClick}
          onMouseEnter={(e) => openTip(e.currentTarget)}
          onMouseLeave={closeTip}
          onFocus={(e) => openTip(e.currentTarget)}
          onBlur={closeTip}
          aria-label={`${track.label} · ${weeksLabel} · ${stageTitle}`}
          className={cn(
            "relative block",
            isPrep
              ? "rounded-[var(--radius-sm)] border opacity-60 hover:opacity-100"
              : "hover:opacity-90",
            !isPrep && segment.isFirst && "rounded-l-[var(--radius-sm)]",
            !isPrep && segment.isLast && "rounded-r-[var(--radius-sm)]",
            selected && "ring-2 ring-[var(--color-primary)]",
            "transition-opacity duration-fast",
          )}
          style={{
            width: widthPx,
            height: heightPx,
            backgroundColor: isPrep ? "transparent" : color,
            borderColor: color,
            backgroundImage: isPrep
              ? `repeating-linear-gradient(135deg, ${color} 0 2px, rgba(255,255,255,0.6) 2px 5px)`
              : undefined,
          } as CSSProperties}
        >
          {labelVisible && (
            <span className="pointer-events-none absolute inset-0 truncate px-1.5 text-2xs leading-5 text-primary-foreground">
              {track.shortLabel}
            </span>
          )}
        </button>
      </div>

      {/* Тултип: портал в body, фиксированная ширина, над сегментом */}
      {tip && typeof document !== "undefined" && createPortal(
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[60] rounded-[var(--radius-md)] border border-border bg-popover p-3 text-foreground shadow-[var(--shadow-lg)]"
          style={{ left: tip.left, bottom: tip.bottom, width: tip.width }}
        >
          <GanttCellTooltip
            track={track}
            cell={cell}
            stageTitle={stageTitle}
            weeksLabel={weeksLabel}
            labels={labels}
          />
        </div>,
        document.body,
      )}
    </>
  );
}