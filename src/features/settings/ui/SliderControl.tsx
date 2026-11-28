"use client";

import { cn } from "@/utils/cn";

interface SliderControlProps {
  value: number;
  min: number;
  max: number;
  step: number;
  format?: (value: number) => string;
  onChange: (value: number) => void;
}

export function SliderControl({
  value,
  min,
  max,
  step,
  format = (v) => `×${v.toFixed(2)}`,
  onChange,
}: SliderControlProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(
          "h-1 flex-1 cursor-pointer appearance-none rounded-full",
          "bg-[var(--color-border)]",
          "[&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3",
          "[&::-webkit-slider-thumb]:appearance-none",
          "[&::-webkit-slider-thumb]:rounded-full",
          "[&::-webkit-slider-thumb]:bg-[var(--color-primary)]",
          "[&::-webkit-slider-thumb]:transition-transform",
          "[&::-webkit-slider-thumb]:hover:scale-110",
          "[&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3",
          "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0",
          "[&::-moz-range-thumb]:bg-[var(--color-primary)]",
        )}
      />
      <span className="w-14 text-right text-xs tabular-nums text-[var(--color-muted-foreground)]">
        {format(value)}
      </span>
    </div>
  );
}