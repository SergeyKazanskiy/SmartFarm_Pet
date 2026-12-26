"use client";

import { useRef } from "react";
import { cn } from "@/utils/cn";
import {
  CATEGORY_GRADIENT_DARK,
  CATEGORY_GRADIENT_LIGHT,
  EXIT_DURATION_MS,
  GOLDEN_RATIO,
} from "../types";
import type { OriginRect, WorkpieceCategory } from "../types";

/**
 * Ячейка категории 1-го уровня с градиентом к центру, золотым сечением
 * и анимацией растягивания при выборе.
 */

interface Props {
  category: WorkpieceCategory; // Данные категории
  isSelected: boolean; // Выбрана ли именно эта ячейка для перехода
  isExiting: boolean; // Идёт ли выход со 1-го уровня
  originRect: OriginRect | null; // Сохранённая геометрия для морфинга
  onSelect: (categoryId: string, rect: OriginRect) => void; // Колбэк выбора ячейки
}

export function CategoryCell({ category, isSelected, isExiting, originRect, onSelect }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (isExiting || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const stage = buttonRef.current.closest("section");
    const stageRect = stage?.getBoundingClientRect();

    onSelect(category.id, {
      left: rect.left - (stageRect?.left ?? 0),
      top: rect.top - (stageRect?.top ?? 0),
      width: rect.width,
      height: rect.height,
    });
  };

  const isDimmed = isExiting && !isSelected;
  const shouldMorph = isExiting && isSelected && originRect !== null;

  return (
    <button
      ref={buttonRef}
      type="button"
      data-interactive
      onClick={handleClick}
      style={{
        aspectRatio: `${GOLDEN_RATIO} / 1`,
        background: `var(--wp-cell-gradient, ${CATEGORY_GRADIENT_LIGHT})`,
        transitionDuration: `${EXIT_DURATION_MS}ms`,
        transitionTimingFunction: "var(--ease-in-out-soft)",
        ...(shouldMorph
          ? {
            //   position: "fixed",
            //   left: 0,
            //   top: 0,
            //   width: "100vw",
            //   height: "100dvh",
            //   zIndex: 50,
            }
          : {}),
      }}
      className={cn(
        "relative flex items-center justify-center border-0 cursor-pointer",
        "overflow-hidden transition-[opacity,width,height,top,left,transform]",
        "text-primary-foreground",
        "[.dark_&]:[--wp-cell-gradient:var(--wp-cell-gradient-dark)]",
        //isDimmed && "opacity-0",
      )}
    >
      <span
        style={{
          filter: "drop-shadow(var(--drop-shadow-text))",
          transitionDuration: `${EXIT_DURATION_MS}ms`,
        }}
        className={cn(
          "px-6 py-3 text-3xl font-[var(--font-weight-semibold)] tracking-wide",
          "transition-[border-color,border-radius,background-color]",
          "rounded-[var(--radius-md)] border",
          shouldMorph ? "border-primary-foreground/80" : "border-transparent",
        )}
      >
        {category.title}
      </span>
    </button>
  );
}