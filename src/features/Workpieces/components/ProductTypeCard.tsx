"use client";

import { cn } from "@/utils/cn";
import { CARD_HEIGHT_RATIO, CARD_WIDTH_RATIO } from "../types";
import type { ProductTypeItem } from "../types";

/**
 * Карточка типа продукта на 2-м уровне («крыло бабочки»).
 */

interface Props {
  item: ProductTypeItem; // Данные типа продукта
  onClick: (typeId: string) => void; // Клик для будущего перехода на 3-й уровень
  cardRef?: (el: HTMLButtonElement | null) => void; // Ref для расчёта кривых Безье
}

export function ProductTypeCard({ item, onClick, cardRef }: Props) {
  return (
    <button
      ref={cardRef}
      type="button"
      data-interactive
      onClick={() => onClick(item.id)}
      style={{
        width: CARD_WIDTH_RATIO,
        height: CARD_HEIGHT_RATIO,
      }}
      className={cn(
        "relative flex flex-col justify-end overflow-hidden cursor-pointer text-left",
        "rounded-[var(--radius-md)] bg-primary text-primary-foreground",
        "shadow-[var(--elevation-2)] border border-border/30",
        "duration-normal ease-[var(--ease-out-expo)]",
      )}
    >
      {/* Фоновое изображение типа продукта */}
      <img
        src={item.imageSrc}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Подпись карточки */}
      <div className="relative z-10 w-full px-4 py-3 bg-primary/85">
        <span className="text-base font-[var(--font-weight-medium)] text-primary-foreground">
          {item.title}
        </span>
      </div>
    </button>
  );
}