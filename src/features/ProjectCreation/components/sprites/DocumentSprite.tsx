"use client";

import type { MouseEvent } from "react";
import type { DocId, OriginRect, SpriteModalActionId } from "../../types/types";
import { DocumentGlyph } from "../icons";

/**
 * Спрайт документа с загнутым уголком и песочным акцентом.
 */

interface Props {
  docId: DocId; // Тип документа
  label: string; // Подпись документа
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
}

export function DocumentSprite({ docId, label, disabled = false, onOpen }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen(docId, { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className="relative w-[114px] h-[146px] cursor-pointer"
    >
      {/* Лист */}
      <span className="relative flex flex-col items-center justify-between w-full h-full pt-7 pb-3 px-2 bg-popover/95 text-foreground border border-indicator-warning/45 shadow-[var(--shadow-sm)] [clip-path:polygon(0_0,74%_0,100%_21%,100%_100%,0_100%)]">
        <span aria-hidden="true" className="absolute right-0 top-0 w-[30px] h-[30px] bg-indicator-warning/25 border-l border-b border-indicator-warning/50" />
        <DocumentGlyph id={docId} className="w-20 h-16 text-indicator-warning" />
        <span className="text-sm font-[var(--font-weight-medium)]">{label}</span>
      </span>
    </button>
  );
}