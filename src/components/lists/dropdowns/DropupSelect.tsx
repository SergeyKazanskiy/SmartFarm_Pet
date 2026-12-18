"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/icon";
import { RaisedButton } from "@/components/ui/buttons/RaisedButton";
import { cn } from "@/utils/cn";
import type { SelectItem } from "@/types/array-types";

/*
	DropupSelect — приподнятая кнопка на всю ширину, над ней выезжает меню.
	Используется внизу aside (под FileNavigator), чтобы меню открывалось
	вверх и не уходило за пределы видимой области.
	label — для разработчика, не рендерится. text — видимый текст кнопки
	(локализуется вызывающей стороной).
*/

interface DropupSelectProps {
	label?: string;
	text: string;
	items: SelectItem[];
	disabled?: boolean;
	onSelect: (id: string) => void;
	className?: string;
}

export function DropupSelect({ text, items,	disabled, onSelect, className }: DropupSelectProps) {
	const [open, setOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement>(null);

	// Закрытие по клику вне компонента
	useEffect(() => {
		if (!open) return;
		const handle = (e: MouseEvent) => {
			if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", handle);
		return () => document.removeEventListener("mousedown", handle);
	}, [open]);

	// Закрытие по Escape
	useEffect(() => {
		if (!open) return;
		const handle = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", handle);
		return () => document.removeEventListener("keydown", handle);
	}, [open]);

	// Тоггл: пустой список — не открываем
	const handleToggle = () => {
		if (items.length === 0) return;
		setOpen((v) => !v);
	};

	// Клик по пункту: закрыть, затем отдать id
	const handleSelect = (id: string) => {
		setOpen(false);
		onSelect(id);
	};

	return (
		<div ref={wrapperRef} className={cn("relative", className)}>
			<RaisedButton size="sm"
				fullWidth
				disabled={disabled}
				onClick={handleToggle}
				aria-haspopup="menu"
				aria-expanded={open}
			>
				<span className="flex-1 truncate text-left">{text}</span>
				<span
					className={cn(
						"inline-flex shrink-0 transition-transform duration-150",
						open ? "rotate-0" : "rotate-180",
					)}
				>
					<Icon name="chevron" size={16} />
				</span>
			</RaisedButton>

			{open && !disabled && items.length > 0 && (
				<div
					role="menu"
					className={cn(
						"absolute bottom-full left-0 right-0 z-50 mb-1",
						"overflow-hidden rounded-[var(--radius-md)]",
						"border border-border bg-popover",
						"shadow-[var(--elevation-3)]",
					)}
				>
					{items.map((item) => (
						<button
							key={item.id}
							type="button"
							role="menuitem"
							onClick={() => handleSelect(item.id)}
							className={cn(
								"block w-full px-3 py-2 text-left text-sm text-foreground",
								"transition-colors hover:bg-accent/40 focus:bg-accent/40 focus:outline-none",
							)}
						>
							{item.name}
						</button>
					))}
				</div>
			)}
		</div>
	);
}