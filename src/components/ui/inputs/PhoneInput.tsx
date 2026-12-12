"use client";

import { useId } from "react";
import { PatternFormat, type PatternFormatProps } from "react-number-format";
import { Icon } from "@/components/icons/icon";
import { cn } from "@/utils/cn";

/*
	PhoneInput — телефон с маской.
	- value: чистая строка без маски ("9991234567")
	- onChange: возвращает чистую строку без маски
	- format/mask: настраиваются, по умолчанию РФ
	Требует пакет react-number-format.
*/

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'size'> {
  label?: string;
  error?: string | null;
  value?: string; // Принимает чистую строку без маски (например, "9991234567")
  onChange?: (value: string) => void; // Возвращает чистую строку наружу
  // Дополнительно разрешаем любые специфичные пропсы от PatternFormat, если они понадобятся
  formatProps?: Partial<PatternFormatProps>; 
}

export const PhoneInput = ({
	label,
	error,
	required,
	value,
	onChange,
	id: idProp,
	// format = "+7 (###) ###-##-##",
	//mask = "_",
	placeholder = "+7 (999) 123-45-67",
	className,
	...rest
}: PhoneInputProps) => {
	const rawId = useId();
	const id = idProp ?? `phone-${rawId.replace(/:/g, "")}`;
	const errorId = `${id}-error`;

	return (
		<div className="flex w-full flex-col gap-1">
			{label && (
				<span className="text-sm text-muted-foreground">
					{label}
					{required && <span className="ml-1 text-red-500">*</span>}
				</span>
			)}

			<div className="relative flex items-center">
				<span className="pointer-events-none absolute left-3">
					<Icon name="phone" size={16} />
				</span>

				<PatternFormat
					{...(rest as any)} // Принудительное приведение типов props снимает любые скрытые конфликты HTML-атрибутов
					id={id}
					type="tel"
					value={value ?? ""}
					format="+7 (###) ###-##-##"
					mask="_"
					placeholder={placeholder}
					required={required}
					onValueChange={(values) => onChange?.(values.value)}
					aria-invalid={error ? "true" : undefined}
					aria-describedby={error ? errorId : undefined}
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
					//{...rest}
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