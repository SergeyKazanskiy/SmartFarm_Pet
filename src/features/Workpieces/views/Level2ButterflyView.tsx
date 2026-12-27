"use client";

import { useRef, type CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { EMBLEM_MAX_HEIGHT_PX, ENTER_DURATION_MS, EXIT_DURATION_MS, HEAD_NOTE_MAX_WIDTH } from "../types";
import type { WorkpieceCategory } from "../types";
import { BackButton } from "../components/BackButton";
import { ButterflyWingTrack } from "../components/ButterflyWingTrack";
import { ConnectorLinesLayer } from "../components/ConnectorLinesLayer";
import { ProductTypeCard } from "../components/ProductTypeCard";
import { useTranslations } from "../hooks/useTranslations";

/**
 * 2-й уровень: «бабочка» — центральная кнопка категории, текст сверху,
 * эмблема снизу, левое и правое крылья и кривые Безье.
 * На крыльях карточки с типовыми решениями
 */

interface Props {
  category: WorkpieceCategory; // Активная категория
  isClosing?: boolean; // Идёт ли закрытие назад (стягивание крыльев и растворение тела)
  isExiting?: boolean; // Идёт ли растворение всей страницы при переходе на 3-й уровень
  isBusy: boolean; // Блокировка кнопки «Назад» на время перехода
  onBack: () => void; // Возврат на 1-й уровень
  onSelectType: (typeId: string) => void; // Клик по карточке (переход на 3-й уровень)
}

export function Level2ButterflyView({ category, isClosing = false, isExiting = false, isBusy, onBack, onSelectType }: Props) {
  const t = useTranslations();

  // Ссылки
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const leftCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rightCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Получение левого и правого списка типов решений
  const mid = Math.ceil(category.types.length / 2);
  const leftTypes = category.types.slice(0, mid);
  const rightTypes = category.types.slice(mid);

  // Растворение центрального «тела» и линий синхронно со сворачиванием крыльев
  const bodyFadeStyle: CSSProperties = {
    opacity: isClosing ? 0 : 1,
    transitionProperty: "opacity",
    transitionDuration: `${ENTER_DURATION_MS}ms`,
    transitionTimingFunction: "var(--ease-in-out-soft)",
  };

  // Растворение всей страницы при переходе 2 -> 3
  const pageStyle: CSSProperties = {
    background: "var(--wp-stage-gradient)",
    opacity: isExiting ? 0 : 1,
    transitionProperty: "opacity",
    transitionDuration: `${EXIT_DURATION_MS}ms`,
    transitionTimingFunction: "var(--ease-in-out-soft)",
    pointerEvents: isExiting || isBusy ? "none" : "auto",
  };

  return (
    <div ref={containerRef} aria-label={t.str("labels.typesAria")}
      style={pageStyle} className="relative flex w-full h-full items-center justify-center overflow-hidden p-8"
    >
      {/* Кнопка возврата в левом верхнем углу ниже Navbar */}
      <div className="absolute top-20 left-6 z-30">
        <BackButton disabled={isBusy} onClick={onBack} />
      </div>

      {/* Слой кривых Безье */}
      <div style={bodyFadeStyle} className="absolute inset-0 pointer-events-none z-0">
        <ConnectorLinesLayer
          containerRef={containerRef}
          centerRef={centerRef}
          leftCardRefs={leftCardRefs}
          rightCardRefs={rightCardRefs}
          expanded={!isClosing}
        />
      </div>

      {/* Композиция «бабочка» */}
      <div className="relative z-10 flex items-center justify-center gap-24 w-full max-w-[1560px]">

        {/* Левое крыло */}
        <ButterflyWingTrack side="left" isClosing={isClosing}>
          {leftTypes.map((item, idx) => (
            <ProductTypeCard
              key={item.id}
              item={item}
              onClick={onSelectType}
              cardRef={(el) => { leftCardRefs.current[idx] = el }}
            />
          ))}
        </ButterflyWingTrack>

        {/* Центр: текст сверху -> кнопка -> эмблема без фона снизу */}
        <div style={bodyFadeStyle} className="flex flex-col items-center gap-lg shrink-0">

          {/* Текст сверху (голова бабочки) */}
          {category.note && (
            <p style={{ maxWidth: HEAD_NOTE_MAX_WIDTH }} className="mb-2 text-center text-xl font-[var(--font-weight-medium)] text-primary-foreground/90 leading-snug">
              {category.note}
            </p>
          )}

          {/* Заголовок  (тело бабочки) */}
          <div ref={centerRef}
            style={{ filter: "drop-shadow(var(--drop-shadow-text))" }}
            className={cn(
              "px-8 py-4 rounded-[var(--radius-md)]",
              "border border-primary-foreground/80",
              "text-3xl font-[var(--font-weight-semibold)] text-primary-foreground",
              "tracking-wide select-none",
            )}
          >
            {category.title}
          </div>

          {/* Змблема (низ бабочки) */}
          {category.emblemSrc && (
            <img src={category.emblemSrc}
              alt={category.emblemAlt ?? category.title}
              style={{ maxHeight: `${EMBLEM_MAX_HEIGHT_PX}px`,filter: "drop-shadow(var(--drop-shadow-text))" }}
              className="w-auto object-contain pointer-events-none select-none"
            />
          )}
        </div>

        {/* Правое крыло */}
        <ButterflyWingTrack side="right" isClosing={isClosing}>
          {rightTypes.map((item, idx) => (
            <ProductTypeCard
              key={item.id}
              item={item}
              onClick={onSelectType}
              cardRef={(el) => { rightCardRefs.current[idx] = el }}
            />
          ))}
        </ButterflyWingTrack>
      </div>
    </div>
  );
}