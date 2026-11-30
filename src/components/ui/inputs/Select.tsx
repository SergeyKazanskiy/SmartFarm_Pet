"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

/*
	Select — универсальный выпадающий список.
	options — { value, label }[]. onChange получает value выбранного пункта.
	label — для разработчика, не рендерится.
*/

export interface SelectOption {
	value: string;
	label: string;
}

interface SelectProps
	extends Omit<
		ComponentPropsWithoutRef<"select">,
		"value" | "onChange" | "multiple" | "size"
	> {
	label?: string; // Для разработчика: назначение списка. Не рендерится.
	value: string;
	options: SelectOption[];
	onChange: (value: string) => void;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
	function Select({ value, options, onChange, disabled, className, ...rest }, ref) {
		return (
			<select
				ref={ref}
				value={value}
				disabled={disabled}
				onChange={(e) => onChange(e.target.value)}
				className={cn(
					"h-7 w-full cursor-pointer rounded-[var(--radius-sm)] border border-border bg-input px-1.5 text-xs text-foreground",
					"transition-colors focus:border-[var(--color-primary)] focus:bg-surface focus:outline-none",
					disabled && "cursor-not-allowed opacity-60",
					className,
				)}
				{...rest}
			>
				{options.map((opt) => (
					<option key={opt.value} value={opt.value}>
						{opt.label}
					</option>
				))}
			</select>
		);
	},
);