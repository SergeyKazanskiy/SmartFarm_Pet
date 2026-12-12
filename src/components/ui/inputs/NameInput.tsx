"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

/*
	NameInput — текстовый input с label, required-звёздочкой и ошибкой.
	Standalone (без FieldWrapper). Все стили — Tailwind + токены темы.
*/

interface NameInputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string | null;
	required?: boolean;
}

export const NameInput = ({
	label,
	error,
	required,
	id: idProp,
	className,
	...rest
}: NameInputProps) => {
	const rawId = useId();
	const id = idProp ?? `name-${rawId.replace(/:/g, "")}`;
	const errorId = `${id}-error`;

	return (
		<div className="flex w-full flex-col gap-1">
			{label && (
				<label htmlFor={id} className="text-sm text-muted-foreground">
					{label}
					{required && <span className="ml-1 text-red-500">*</span>}
				</label>
			)}

			<input
				id={id}
				type="text"
				required={required}
				aria-invalid={error ? "true" : undefined}
				aria-describedby={error ? errorId : undefined}
				placeholder="Имя"
				className={cn(
					"h-10 w-full rounded-[var(--radius-sm)] border bg-input px-3 text-sm text-foreground",
					"placeholder:text-muted-foreground/60",
					"transition-colors focus:outline-none",
					"disabled:cursor-not-allowed disabled:opacity-60",
					error
						? "border-red-500 focus:border-red-500"
						: "border-border focus:border-[var(--color-primary)]",
					className,
				)}
				{...rest}
			/>

			{error && (
				<p id={errorId} className="text-xs text-red-500">
					{error}
				</p>
			)}
		</div>
	);
};