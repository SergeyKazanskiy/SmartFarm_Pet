"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { EXIT_DURATION_MS } from "../types";
import type { DetailViewMode, ProductItem, ProductTypeItem } from "../types";
import { BackButton } from "../components/BackButton";
import { IfcViewerPlaceholder } from "../components/IfcViewerPlaceholder";
import { useTranslations } from "../hooks/useTranslations";

/**
 * 3-й уровень: статичный прозрачный aside со списком продуктов + главная область (2D / 3D).
 */

interface Props {
  typeItem: ProductTypeItem; // Выбранный тип товара
  products: ProductItem[]; // Одноуровневый список продуктов
  selectedProductId: string | null; // Активный продукт в aside
  viewMode: DetailViewMode; // Текущий режим: 2d или 3d
  isExiting?: boolean; // Растворение при возврате
  isEntering?: boolean; // Проявление при входе
  isBusy: boolean; // Блокировка навигации на время перехода
  onBack: () => void; // Возврат на 2-й уровень
  onSelectProduct: (productId: string) => void; // Выбор продукта в aside
  onChangeViewMode: (mode: DetailViewMode) => void; // Переключение 2D / 3D
  onAddToProject: (productId: string) => void; // Добавление в проект
}

export function Level3DetailView({ typeItem, products, selectedProductId, viewMode, isExiting = false, isEntering = false, isBusy,
  onBack, onSelectProduct, onChangeViewMode, onAddToProject }: Props) {
  const t = useTranslations();
  const [revealed, setRevealed] = useState(!isEntering);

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
  }, [isEntering, typeItem.id]);

  const activeProduct =
    products.find((p) => p.id === selectedProductId) ?? products[0];

  const targetOpacity = isExiting ? 0 : isEntering ? (revealed ? 1 : 0) : 1;

  const pageStyle: CSSProperties = {
    background: "var(--wp-stage-gradient)",
    opacity: targetOpacity,
    transitionProperty: "opacity",
    transitionDuration: `${EXIT_DURATION_MS}ms`,
    transitionTimingFunction: "var(--ease-in-out-soft)",
    pointerEvents: isExiting || isBusy ? "none" : "auto",
  };

  return (
    <div style={pageStyle} className="flex w-full h-full pt-16 overflow-hidden text-primary-foreground">

      {/* Левый статичный прозрачный aside */}
      <aside className="flex w-[280px] shrink-0 flex-col border-r border-primary-foreground/25 bg-transparent">

        {/* Верхняя панель aside с нижней границей */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-primary-foreground/25 px-4">
          <BackButton disabled={isBusy} onClick={onBack} />
          <h2 className="truncate text-base font-[var(--font-weight-semibold)]">
            {typeItem.title}
          </h2>
        </div>

        {/* Одноуровневый список продуктов */}
        <nav
          aria-label={t.str("labels.productsListAria")}
          className="flex-1 overflow-y-auto p-2 space-y-1"
        >
          {products.map((product) => {
            const isActive = activeProduct?.id === product.id;

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product.id)}
                style={
                  isActive
                    ? { backgroundColor: "rgba(255, 255, 255, 0.22)" }
                    : undefined
                }
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-[var(--radius-sm)]",
                  "text-sm font-[var(--font-weight-medium)] transition-colors",
                  "hover:bg-white/10 cursor-pointer",
                  isActive && "ring-1 ring-primary-foreground/40",
                )}
              >
                {product.title}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Главная область */}
      <div className="flex flex-1 min-w-0 flex-col bg-transparent">

        {/* Прозрачная верхняя панель с нижней границей */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-primary-foreground/25 px-6">
          <div className="flex min-w-0 items-center gap-4">

            {/* Переключатель 2D / 3D */}
            <div className="inline-flex shrink-0 rounded-[var(--radius-sm)] border border-primary-foreground/35 p-0.5">
              <button
                type="button"
                onClick={() => onChangeViewMode("2d")}
                style={
                  viewMode === "2d"
                    ? { backgroundColor: "rgba(255, 255, 255, 0.24)" }
                    : undefined
                }
                className="px-3 py-1 text-xs font-[var(--font-weight-semibold)] rounded-[var(--radius-sm)] cursor-pointer"
              >
                {t.str("labels.view2d")}
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode("3d")}
                style={
                  viewMode === "3d"
                    ? { backgroundColor: "rgba(255, 255, 255, 0.24)" }
                    : undefined
                }
                className="px-3 py-1 text-xs font-[var(--font-weight-semibold)] rounded-[var(--radius-sm)] cursor-pointer"
              >
                {t.str("labels.view3d")}
              </button>
            </div>

            {/* Развёрнутое название выбранного продукта */}
            <h1 className="truncate text-lg font-[var(--font-weight-semibold)]">
              {activeProduct?.fullTitle ?? typeItem.title}
            </h1>
          </div>

          {/* Локализованная кнопка «Добавить в проект» */}
          {activeProduct && (
            <button
              type="button"
              onClick={() => onAddToProject(activeProduct.id)}
              style={{ backgroundColor: "rgba(255, 255, 255, 0.22)" }}
              className={cn(
                "shrink-0 px-4 py-2 rounded-[var(--radius-sm)]",
                "border border-primary-foreground/45 text-sm font-[var(--font-weight-medium)]",
                "hover:bg-white/30 transition-colors cursor-pointer",
              )}
            >
              {t.str("labels.addToProject")}
            </button>
          )}
        </header>


        {/* Контент: 2D (две колонки) или 3D (IFC Viewer заглушка) */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {!activeProduct ? null : viewMode === "3d" ? (
            <IfcViewerPlaceholder
              ifcUrl={activeProduct.ifcUrl}
              productTitle={activeProduct.fullTitle}
            />
          ) : (
            <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_340px] gap-2 p-2 overflow-y-auto">
              
              {/* Левая колонка: центрированное изображение с сохранением пропорций */}
              <div className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-primary-foreground/20 bg-black/10">
                <img
                  src={activeProduct.imageSrc}
                  alt={activeProduct.fullTitle}
                  className="absolute inset-0 h-full w-full object-contain select-none"
                />
              </div>

              {/* Правая колонка: панель неизменяемых свойств */}
              <aside className="rounded-[var(--radius-md)] border border-primary-foreground/25 bg-black/10 p-5">
                <h3 className="mb-4 text-sm font-[var(--font-weight-semibold)] uppercase tracking-wider text-primary-foreground/85">
                  {t.str("labels.properties")}
                </h3>
                <dl className="divide-y divide-primary-foreground/15 text-sm">
                  {activeProduct.properties.map((prop) => (
                    <div
                      key={prop.label}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <dt className="text-primary-foreground/75">{prop.label}</dt>
                      <dd className="text-right font-[var(--font-weight-medium)]">
                        {prop.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}