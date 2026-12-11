"use client";

import type { ReactNode } from "react";
import type { ModalSize } from "@/stores/useOverlayStore";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { IconButton } from "@/components/icons/icon-button";

/*
	Контейнер модальных окон.
	- title: если задан — рендерится шапка (заголовок + кнопка закрытия).
	  Если не задан — шапки нет, кнопка закрытия плавает в правом верхнем углу.
	- closable: если false — кнопки закрытия нет (Escape всё равно закрывает,
	  т.к. это логика PopupWrapper).
*/

type Props = {
	children: ReactNode;
	size: ModalSize;
	title?: string;
	closable?: boolean;
};

const sizes: Record<ModalSize, string> = {
	xs: "max-w-[400px]",
	sm: "max-w-[560px]",
	md: "max-w-[760px]",
	lg: "max-w-[1000px]",
	xl: "max-w-[1200px]",
};

export default function ModalContainer({
	children,
	size,
	title,
	closable = true,
}: Props) {
	const closeOverlay = useOverlayStore((s) => s.closeOverlay);

	const closeButton = closable ? (
		<IconButton
			name="close"
			label="Закрыть"
			size={16}
			buttonSize={28}
			onClick={closeOverlay}
		/>
	) : null;

	return (
		<div className="overlay-fade-in fixed inset-0 z-50 flex items-center justify-center p-4">
			<div
				className={`overlay-modal-in relative flex max-h-full w-full ${sizes[size]} flex-col overflow-hidden rounded-xl border bg-background shadow-2xl`}
			>
				{title ? (
					<>
						<header className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5">
							<h2 className="truncate text-base font-[var(--font-weight-semibold)] text-foreground">
								{title}
							</h2>
							{closeButton}
						</header>
						<div className="min-h-0 flex-1 overflow-auto">{children}</div>
					</>
				) : (
					<>
						{closeButton && (
							<div className="absolute right-2 top-2 z-10">{closeButton}</div>
						)}
						{children}
					</>
				)}
			</div>
		</div>
	);
}