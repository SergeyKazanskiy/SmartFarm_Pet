import React, { memo } from "react";
import { ZoomIn, ZoomOut, RefreshCw, Info, Download } from "../../components/icons";

interface ChartToolbarProps {
  title?: string;
  subtitle?: string;
  description?: string;
  onResetZoom?: () => void;
  onRefresh?: () => void;
  isZoomed?: boolean;
}

export const ChartToolbar = memo(function ChartToolbar({
  title,
  subtitle,
  description,
  onResetZoom,
  onRefresh,
  isZoomed,
}: ChartToolbarProps) {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
      <div>
        {title && <h3 className="text-sm font-semibold text-slate-100">{title}</h3>}
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-1.5 text-slate-400">
        {description && (
          <button title={description} className="p-1 hover:text-slate-200 rounded">
            <Info className="h-4 w-4" />
          </button>
        )}
        {isZoomed && onResetZoom && (
          <button
            onClick={onResetZoom}
            className="flex items-center gap-1 px-2 py-0.5 text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded hover:bg-cyan-500/20"
          >
            <ZoomOut className="h-3 w-3" /> Сбросить Zoom
          </button>
        )}
        {onRefresh && (
          <button onClick={onRefresh} className="p-1 hover:text-slate-200 rounded">
            <RefreshCw className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
});