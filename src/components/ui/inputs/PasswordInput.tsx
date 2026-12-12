"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import { Icon } from "@/components/icons/icon";
import { getIconPath, type IconName } from "@/components/icons/icon-paths";
import { cn } from "@/utils/cn";

/*
	PasswordInput — password с иконкой замка и переключателем видимости (eye).
	Standalone (без FieldWrapper).
*/

interface PasswordInputProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
	label?: string;
	error?: string | null;
	required?: boolean;
}

export const PasswordInput = ({
	label,
	error,
	required,
	id: idProp,
	className,
	...rest
}: PasswordInputProps) => {
	const [isVisible, setIsVisible] = useState(false);
	const rawId = useId();
	const id = idProp ?? `password-${rawId.replace(/:/g, "")}`;
	const errorId = `${id}-error`;

	const eyeName: IconName = isVisible ? "eyeOff" : "eye";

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
					<Icon name="lock" size={16} />
				</span>

				<input
					id={id}
					type={isVisible ? "text" : "password"}
					required={required}
					aria-invalid={error ? "true" : undefined}
					aria-describedby={error ? errorId : undefined}
					placeholder="Пароль"
					className={cn(
						"h-10 w-full rounded-[var(--radius-sm)] border bg-input pl-9 pr-10 text-sm text-foreground",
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

				<button
					type="button"
					onClick={() => setIsVisible((v) => !v)}
					tabIndex={-1}
					aria-label={isVisible ? "Скрыть пароль" : "Показать пароль"}
					className="absolute right-2 flex items-center text-muted-foreground transition-colors hover:text-foreground focus:outline-none"
				>
					{/* Инлайн SVG — чтобы цвет следовал за :hover кнопки (Icon фиксирует свой цвет) */}
					<svg
						width={16}
						height={16}
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth={2}
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d={getIconPath(eyeName)} />
					</svg>
				</button>
			</div>

			{error && (
				<p id={errorId} className="text-xs text-red-500">
					{error}
				</p>
			)}
		</div>
	);
};