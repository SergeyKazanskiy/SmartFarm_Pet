"use client";

import { useId } from "react";
import { cn } from "@/utils/cn";

/*
	RadioGroup — горизонтальная группа радио-кнопок (равные доли ширины).
	Контролируемый: selectedValue + onSelect.
	label — видимая подпись группы над рядом.
*/

interface RadioItem {
	id: string;
	label: string;
}

interface RadioGroupProps {
	label?: string;
	items: RadioItem[];
	selectedValue: string;
	onSelect: (value: string) => void;
	disabled?: boolean;
	className?: string;
}

export function RadioGroup({
	label,
	items,
	selectedValue,
	onSelect,
	disabled = false,
	className,
}: RadioGroupProps) {
	// useId возвращает ':r0:' — двоеточия ломают CSS-селекторы. Убираем.
	const rawId = useId();
	const groupId = `rg-${rawId.replace(/:/g, "")}`;
	const labelId = `${groupId}-label`;

	return (
		<div className={cn("flex w-full flex-col gap-1", className)}>
			{label && (
				<span id={labelId} className="text-xs text-muted-foreground">
					{label}
				</span>
			)}

			<div
				role="radiogroup"
				aria-labelledby={label ? labelId : undefined}
				className="flex w-full gap-2"
			>
				{items.map((item) => {
					const isChecked = selectedValue === item.id;
					return (
						<label
							key={item.id}
							className={cn(
								"flex min-w-0 flex-1 cursor-pointer select-none flex-col items-center justify-center gap-1 rounded-[var(--radius-sm)] px-2 py-2 text-center transition-colors",
								!disabled && "hover:bg-accent/20",
								disabled && "cursor-not-allowed opacity-60",
							)}
						>
							<input
								type="radio"
								name={groupId}
								value={item.id}
								checked={isChecked}
								onChange={() => onSelect(item.id)}
								disabled={disabled}
								className="cursor-pointer accent-[var(--color-primary)] disabled:cursor-not-allowed"
							/>
							<span className="w-full truncate text-xs">{item.label}</span>
						</label>
					);
				})}
			</div>
		</div>
	);
}