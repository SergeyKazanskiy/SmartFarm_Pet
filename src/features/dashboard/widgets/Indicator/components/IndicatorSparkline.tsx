"use client";

import { useId } from "react";
import { calculateSparklinePoints } from "../utils";
import { cn } from "@/utils/cn";

/**
 * Мини-график тренда: линия + полупрозрачная заливка.
 * "use client" — из-за useId (нужен для уникального id градиента).
 */

interface Props {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function IndicatorSparkline({ data, color = "currentColor", width = 120, height = 36, className }: Props) {
  const gradId = `sparkline-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (!data || data.length < 2) return null;

  const { path, fill } = calculateSparklinePoints(data, width, height);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn(className)} aria-hidden="true">
      {/* Градиент заливки: 25% цвета линии → 0% */}
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${gradId})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}