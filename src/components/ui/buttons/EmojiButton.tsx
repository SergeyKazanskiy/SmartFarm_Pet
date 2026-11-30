"use client";

import { cn } from "@/utils/cn";

/*
	EmojiButton — кнопка с эмодзи (логотип, флаг языка).
	label — a11y-подпись, не рендерится.
*/

interface EmojiButtonProps {
	emoji: string;
	label: string;
	size?: number;       // размер эмодзи
	buttonSize?: number; // размер кликабельной области
	disabled?: boolean;
	onClick?: () => void;
	className?: string;
}

export function EmojiButton({ emoji, label, size = 20, buttonSize = 40, disabled, onClick, className }: EmojiButtonProps) {
	return (
		<button
			type="button"
			aria-label={label}
			title={label}
			disabled={disabled}
			onClick={disabled ? undefined : onClick}
			className={cn(
				"inline-flex items-center justify-center rounded",
				"border border-transparent transition-colors",
				disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-accent/40",
				className,
			)}
			style={{ width: buttonSize, height: buttonSize, fontSize: size, lineHeight: 1 }}
		>
			<span aria-hidden="true">{emoji}</span>
		</button>
	);
}