"use client";

import { Fragment } from "react";
import { RaisedButton } from "@/components/ui/buttons/RaisedButton";
import { Tooltip } from "@/components/ui/tooltips/Tooltip";
import type { SelectItem } from "@/types/array-types";
import { cn } from "@/utils/cn";

/*
	ActionsPanel — вертикальный список кнопок действий.
	Каждая кнопка — на всю ширину, при клике вызывает onAction(id).
	Tooltip — по паттерну ButtonsBar (опциональный item.tooltip).
	label — для разработчика, не рендерится.
*/

const DEFAULT_EMPTY = "Нет доступных действий";

interface ActionsPanelProps {
	label?: string; // Для разработчика: назначение панели. Не рендерится.
	items: SelectItem[];
	emptyText?: string; // Фолбэк — DEFAULT_EMPTY
	onAction: (id: string) => void;
	onTooltipClick?: (id: string) => void;
	className?: string;
}

export function ActionsPanel({ items, emptyText, onAction, onTooltipClick, className }: ActionsPanelProps) {
	const empty = emptyText ?? DEFAULT_EMPTY;

	return (
		<section
			className={cn(
				"flex min-h-0 w-full flex-col gap-1 overflow-y-auto text-sm text-foreground",
				className,
			)}
		>
			{items.length === 0 ? (
				<p className="text-sm text-muted-foreground">{empty}</p>
			) : (
				items.map((item) => {
					const button = (
						<RaisedButton
							size="md"
							fullWidth
							onClick={() => onAction(item.id)}
						>
							{item.name}
						</RaisedButton>
					);

					return item.tooltip ? (
						<Tooltip
							key={item.id}
							id={item.id}
							content={item.tooltip}
							onTooltipClick={onTooltipClick}
						>
							{button}
						</Tooltip>
					) : (
						<Fragment key={item.id}>{button}</Fragment>
					);
				})
			)}
		</section>
	);
}