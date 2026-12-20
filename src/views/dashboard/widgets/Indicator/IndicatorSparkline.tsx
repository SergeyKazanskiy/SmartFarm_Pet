import React, { memo, useMemo } from "react";

interface IndicatorSparklineProps {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}

export const IndicatorSparkline = memo(function IndicatorSparkline({
  data,
  color = "currentColor",
  width = 120,
  height = 36,
  className,
}: IndicatorSparklineProps) {
  const points = useMemo(() => {
    if (!data || data.length < 2) return { path: "", fill: "" };

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min === 0 ? 1 : max - min;
    const padding = 2;
    const innerHeight = height - padding * 2;

    const coords = data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - padding - ((val - min) / range) * innerHeight;
      return { x, y };
    });

    const path = coords.reduce(
      (acc, point, i) => (i === 0 ? `M ${point.x},${point.y}` : `${acc} L ${point.x},${point.y}`),
      ""
    );

    const fill = `${path} L ${width},${height} L 0,${height} Z`;

    return { path, fill };
  }, [data, width, height]);

  if (!data || data.length < 2) return null;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sparkline-grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0.0} />
        </linearGradient>
      </defs>
      <path d={points.fill} fill={`url(#sparkline-grad-${color})`} />
      <path d={points.path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});