"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { buttonBaseClass, buttonSizeClass, type ButtonSize } from "./shared";

/*
	RaisedButton — «физическая» кнопка с гранями (bevel), без материала.
	Вид — из styles/buttons.css (.raised-button).
	Работает от токенов темы; реагирует на шкалы UI.
	data-interactive не ставим: bevel — это и есть собственный эффект.
	label — для разработчика, не рендерится.
*/

interface RaisedButtonProps extends Omit<ComponentPropsWithoutRef<"button">, "type"> {
	label?: string; // Для разработчика: назначение кнопки. Не рендерится.
	size?: ButtonSize;
	fullWidth?: boolean; // Растянуть на всю ширину + выровнять содержимое влево
	children?: ReactNode;
}

export const RaisedButton = forwardRef<HTMLButtonElement, RaisedButtonProps>(
	function RaisedButton(
		{ size = "md", fullWidth = false, disabled, className, children, ...rest },
		ref,
	) {
		return (
			<button
				ref={ref}
				type="button"
				disabled={disabled}
				className={cn(
					buttonBaseClass,
					buttonSizeClass[size],
					"raised-button",
					"border border-border",
					"bg-surface text-foreground",
					"hover:bg-accent/40",
					"disabled:cursor-not-allowed disabled:opacity-60",
					fullWidth && "w-full justify-start!",
					className,
				)}
				{...rest}
			>
				<span className="relative z-10 inline-flex items-center gap-2">
					{children}
				</span>
			</button>
		);
	},
);