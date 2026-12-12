"use client";

import { forwardRef, useCallback, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { MaterialId } from "@/types/materials";
import { buttonBaseClass, buttonSizeClass, type ButtonSize } from "./shared";

/*
	CrystalButton — декоративная кнопка с кристаллической поверхностью.
	Фон/фасеты/бордер/тень/текст — из [data-material="crystal-*"] + .surface-crystal
	(см. styles/crystal.css). Иконки/текст — поверх фасетов (z-10).
	Flash при клике — one-shot CSS-анимация .crystal-flash (700 мс).
*/

type Gem = "ruby" | "sapphire" | "emerald";

const GEM_MATERIAL: Record<Gem, MaterialId> = {
	ruby: "crystal-ruby",
	sapphire: "crystal-sapphire",
	emerald: "crystal-emerald",
};

interface CrystalButtonProps extends ComponentPropsWithoutRef<"button"> {
	label?: string; // Для разработчика: назначение. Не рендерится.
	gem?: Gem;
	size?: ButtonSize;
	children?: ReactNode;
}

export const CrystalButton = forwardRef<HTMLButtonElement, CrystalButtonProps>(
	function CrystalButton(
		{
			type = "button",
			gem = "ruby",
			size = "md",
			disabled,
			className,
			children,
			onClick,
			onAnimationEnd,
			...rest
		},
		ref,
	) {
		const [flashing, setFlashing] = useState(false);

		// Клик: запускаем flash + пробрасываем onClick родителю
		const handleClick = useCallback(
			(e: React.MouseEvent<HTMLButtonElement>) => {
				setFlashing(true);
				onClick?.(e);
			},
			[onClick],
		);

		// Конец анимации: гасим flash (срабатывает только на .crystal-flash,
		// глобальные hover-эффекты бесконечные — их animationend не приходит)
		const handleAnimationEnd = useCallback(
			(e: React.AnimationEvent<HTMLButtonElement>) => {
				if (flashing) setFlashing(false);
				onAnimationEnd?.(e);
			},
			[flashing, onAnimationEnd],
		);

		const materialId = GEM_MATERIAL[gem];

		return (
			<button
				ref={ref}
				type={type}
				disabled={disabled}
				data-material={materialId}
				data-interactive={disabled ? undefined : ""}
				onClick={handleClick}
				onAnimationEnd={handleAnimationEnd}
				className={cn(
					buttonBaseClass,
					buttonSizeClass[size],
					"surface-crystal",
					"border border-[var(--surface-border,var(--color-border))]",
					"shadow-[var(--surface-shadow,var(--shadow-sm))]",
					"text-[var(--surface-fg,var(--color-foreground))]",
					"hover:brightness-110 active:brightness-90",
					flashing && "crystal-flash",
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