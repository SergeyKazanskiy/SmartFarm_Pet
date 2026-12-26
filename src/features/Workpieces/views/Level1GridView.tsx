"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/utils/cn";
import {
  CATEGORY_GRADIENT_LIGHT,
  EXIT_DURATION_MS,
  GRID_COLUMNS,
} from "../types";
import type { OriginRect, WorkpieceCategory } from "../types";
import { CategoryCell } from "../components/CategoryCell";
import { useTranslations } from "../hooks/useTranslations";

/**
 * 1-й уровень: градиентный фон во всю страницу под сеткой категорий из 3 столбцов.
 * Плавное растворение при уходе и проявление при возврате.
 */

interface Props {
  categories: WorkpieceCategory[]; // Список категорий
  selectedCategoryId: string | null; // Выбранная категория
  isExiting: boolean; // Идёт ли растворение перед переходом на 2-й уровень
  isEntering?: boolean; // Идёт ли проявление при возврате со 2-го уровня
  originRect: OriginRect | null; // Геометрия выбранной ячейки (на будущее)
  onSelectCategory: (categoryId: string, rect: OriginRect) => void; // Колбэк клика по ячейке
}

export function Level1GridView({
  categories,
  selectedCategoryId,
  isExiting,
  isEntering = false,
  originRect,
  onSelectCategory,
}: Props) {
  const t = useTranslations();
  const [revealed, setRevealed] = useState(!isEntering); // Для плавного fade-in при возврате

  useEffect(() => {
    if (!isEntering) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    let raf1 = 0;
    let raf2 = 0;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setRevealed(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isEntering]);

  const targetOpacity = isExiting ? 0 : isEntering ? (revealed ? 1 : 0) : 1;

  const wrapperStyle: CSSProperties = {
    background: CATEGORY_GRADIENT_LIGHT, // Весь фон 1-й страницы под карточками — градиент
    opacity: targetOpacity,
    transitionProperty: "opacity",
    transitionDuration: `${EXIT_DURATION_MS}ms`,
    transitionTimingFunction: "var(--ease-in-out-soft)",
    pointerEvents: isExiting ? "none" : "auto",
  };

  return (
    <div style={wrapperStyle} className="w-full h-full overflow-auto">
      <div
        aria-label={t.str("labels.categoriesAria")}
        style={{ gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))` }}
        className={cn("grid w-full min-h-full content-center gap-md p-8")}
      >
        {categories.map((category) => (
          <CategoryCell
            key={category.id}
            category={category}
            isSelected={category.id === selectedCategoryId}
            isExiting={false}
            originRect={originRect}
            onSelect={onSelectCategory}
          />
        ))}
      </div>
    </div>
  );
}