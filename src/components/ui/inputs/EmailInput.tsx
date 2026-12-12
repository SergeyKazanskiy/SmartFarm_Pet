"use client";

import { useId, type InputHTMLAttributes } from "react";
import { Icon } from "@/components/icons/icon";
import { cn } from "@/utils/cn";

/*
	EmailInput — email input с иконкой, label и ошибкой.
	Standalone (без FieldWrapper).
*/

interface EmailInputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string | null;
	required?: boolean;
}

export const EmailInput = ({
	label,
	error,
	required,
	id: idProp,
	className,
	...rest
}: EmailInputProps) => {
	const rawId = useId();
	const id = idProp ?? `email-${rawId.replace(/:/g, "")}`;
	const errorId = `${id}-error`;

	return (
		<div className="flex w-full flex-col gap-1">
			{label && (
				<label htmlFor={id} className="text-sm text-muted-foreground">
					{label}
					{required && <span className="ml-1 text-red-500">*</span>}
				</label>
			)}

			<div className="relative flex items-center">
				<span className="pointer-events-none absolute left-3">
					<Icon name="email" size={16} />
				</span>
				<input
					id={id}
					type="email"
					required={required}
					aria-invalid={error ? "true" : undefined}
					aria-describedby={error ? errorId : undefined}
					placeholder="example@mail.com"
					className={cn(
						"h-10 w-full rounded-[var(--radius-sm)] border bg-input pl-9 pr-3 text-sm text-foreground",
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
			</div>

			{error && (
				<p id={errorId} className="text-xs text-red-500">
					{error}
				</p>
			)}
		</div>
	);
};