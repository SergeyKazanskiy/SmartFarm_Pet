"use client";

import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

/*
	Slider — универсальный слайдер (input type="range").
	Справа — текущее значение с опциональным unit ("%", "px", "°").
	label — для разработчика, не рендерится.
*/

interface SliderProps
	extends Omit<
		ComponentPropsWithoutRef<"input">,
		"value" | "onChange" | "type" | "min" | "max" | "step"
	> {
	label?: string; // Для разработчика: назначение слайдера. Не рендерится.
	value: number;
	min: number;
	max: number;
	step?: number;
	unit?: string; // "%", "px", "°" — отображается после числа
	onChange: (value: number) => void;
}

// Слайдер с текущим значением
export function Slider({
	value,
	min,
	max,
	step = 1,
	unit,
	onChange,
	disabled,
	className,
	...rest
}: SliderProps) {
	return (
		<div className={cn("flex h-7 w-full items-center gap-2", className)}>
			<input
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				disabled={disabled}
				onChange={(e) => onChange(Number(e.target.value))}
				className={cn(
					"h-1.5 w-full cursor-pointer appearance-none rounded-[var(--radius-xs)] bg-muted accent-[var(--color-primary)]",
					disabled && "cursor-not-allowed opacity-60",
				)}
				{...rest}
			/>
			<span className="w-10 shrink-0 text-right font-mono text-xs text-muted-foreground">
				{value}
				{unit}
			</span>
		</div>
	);
}