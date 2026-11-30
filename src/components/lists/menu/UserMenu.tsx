"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/icon";
import { cn } from "@/utils/cn";

/*
	UserMenu — кнопка с ролью пользователя + dropdown (Профиль / Выйти).
	Открывается вниз. Закрывается: клик вне, Escape, повторное нажатие.
	label — a11y-подпись кнопки (не рендерится).
*/

interface UserMenuProps {
	label?: string; // a11y: "Меню пользователя". Не рендерится.
	roleLabel: string; // Видимый текст (локализован вызывающей стороной)
	profileLabel?: string; // default: "Профиль"
	logoutLabel?: string;  // default: "Выйти"
	onProfile: () => void;
	onLogout: () => void;
	className?: string;
}

export function UserMenu({
	label = "Меню пользователя",
	roleLabel,
	profileLabel = "Профиль",
	logoutLabel = "Выйти",
	onProfile,
	onLogout,
	className,
}: UserMenuProps) {
	const [open, setOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;
		const onMouse = (e: MouseEvent) => {
			if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
		};
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onMouse);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onMouse);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	const pick = (fn: () => void) => () => {
		setOpen(false);
		fn();
	};

	return (
		<div ref={wrapperRef} className={cn("relative", className)}>
			<button
				type="button"
				aria-label={label}
				aria-haspopup="menu"
				aria-expanded={open}
				onClick={() => setOpen((v) => !v)}
				className={cn(
					"inline-flex h-10 items-center gap-1 rounded border border-border",
					"bg-surface px-3 text-sm text-foreground transition-colors hover:bg-accent/40",
				)}
			>
				<span className="truncate">{roleLabel}</span>
				<Icon name="chevron" size={14} />
			</button>

			{open && (
				<div
					role="menu"
					className={cn(
						"absolute right-0 top-full z-50 mt-1 min-w-40",
						"overflow-hidden rounded-[var(--radius-md)]",
						"border border-border bg-popover shadow-[var(--elevation-3)]",
					)}
				>
					<button
						type="button"
						role="menuitem"
						onClick={pick(onProfile)}
						className="block w-full px-3 py-2 text-left text-sm text-foreground hover:bg-accent/40 focus:bg-accent/40 focus:outline-none"
					>
						{profileLabel}
					</button>
					<button
						type="button"
						role="menuitem"
						onClick={pick(onLogout)}
						className="block w-full px-3 py-2 text-left text-sm text-foreground hover:bg-accent/40 focus:bg-accent/40 focus:outline-none"
					>
						{logoutLabel}
					</button>
				</div>
			)}
		</div>
	);
}