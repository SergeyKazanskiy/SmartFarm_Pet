"use client";

import { ZoomIn, ZoomOut, RefreshCw, Info, Download } from "@/features/dashboard/components/icons";

/**
 * Шапка графика: заголовок, подзаголовок, кнопки действий (info, сброс зума, обновление).
 */

interface Props {
  title?: string;
  subtitle?: string;
  description?: string;
  resetZoomLabel?: string;
  onResetZoom?: () => void;
  onRefresh?: () => void;
  isZoomed?: boolean;
}

export function ChartToolbar({ title, subtitle, description, resetZoomLabel = "Сбросить Zoom", onResetZoom, onRefresh, isZoomed }: Props) {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
      {/* Левая колонка: заголовок и подзаголовок */}
      <div>
        {title && (
          <h3 className="text-sm font-[var(--font-weight-semibold)] text-foreground">{title}</h3>
        )}
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      {/* Правая колонка: кнопки действий */}
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {description && (
          <button title={description} className="p-1 hover:text-foreground rounded-sm">
            <Info className="h-4 w-4" />
          </button>
        )}
        {isZoomed && onResetZoom && (
          <button
            onClick={onResetZoom}
            className="flex items-center gap-1 px-2 py-0.5 text-xs bg-primary/10 text-primary border border-primary/20 rounded-sm hover:bg-primary/20"
          >
            <ZoomOut className="h-3 w-3" /> {resetZoomLabel}
          </button>
        )}
        {onRefresh && (
          <button onClick={onRefresh} className="p-1 hover:text-foreground rounded-sm">
            <RefreshCw className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}