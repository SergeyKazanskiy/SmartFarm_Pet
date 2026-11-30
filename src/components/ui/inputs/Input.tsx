"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

/*
	Input — универсальное поле ввода (text / number).
	Контролируемый: onChange принимает уже распарсенное значение (string | number).
	label — для разработчика, не рендерится.
	Токены темы (бордер, фон, фокус) → автоматически реагирует на настройки.
*/

interface InputProps
	extends Omit<ComponentPropsWithoutRef<"input">, "value" | "onChange" | "type" | "size"> {
	label?: string; // Для разработчика: назначение поля. Не рендерится.
	type?: "text" | "number";
	value: string | number;
	onChange: (value: string | number) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
	function Input({ type = "text", value, onChange, disabled, className, ...rest }, ref) {
		return (
			<input
				ref={ref}
				type={type}
				value={value}
				disabled={disabled}
				onChange={(e) =>
					onChange(type === "number" ? Number(e.target.value) : e.target.value)
				}
				className={cn(
					"h-7 w-full rounded-[var(--radius-sm)] border border-border bg-input px-2 text-xs text-foreground",
					"transition-colors focus:border-[var(--color-primary)] focus:bg-surface focus:outline-none",
					disabled && "cursor-not-allowed opacity-60",
					className,
				)}
				{...rest}
			/>
		);
	},
);