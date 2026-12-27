"use client";

// Публичный API и оркестратор фичи Workpieces (цикл 1 <-> 2 <-> 3).

import { useEffect } from "react";
import type { WorkpieceCategory, WorkpiecesLevel, WorkpiecesProps } from "./types";
import { useWorkpiecesData } from "./stores/useWorkpiecesData";
import { useWorkpiecesState } from "./stores/useWorkpiecesState";
import { goBack, clearNavigationTimers, selectCategory, selectProductType,
  selectProduct, setDetailViewMode, addProductToProject } from "./stores/actions";
import { mockCategories } from "./tests/mockData";
import { StageViewport } from "./components/StageViewport";
import { AnimatedLayer } from "./components/AnimatedLayer";
import { Level1GridView } from "./views/Level1GridView";
import { Level2ButterflyView } from "./views/Level2ButterflyView";
import { Level3DetailView } from "./views/Level3DetailView";
import { useTranslations } from "./hooks/useTranslations";

export { useWorkpiecesData } from "./stores/useWorkpiecesData";
export { useWorkpiecesState } from "./stores/useWorkpiecesState";
export type { WorkpiecesProps, WorkpieceCategory, ProductTypeItem, WorkpiecesLevel } from "./types";

export function Workpieces({ className, categories, onSelectType }: WorkpiecesProps) {
  const t = useTranslations();

  const storedCategories = useWorkpiecesData((s) => s.categories);
  const initialized = useWorkpiecesData((s) => s.initialized);
  const setCategories = useWorkpiecesData((s) => s.setCategories);

  const currentLevel = useWorkpiecesState((s) => s.currentLevel);
  const selectedCategoryId = useWorkpiecesState((s) => s.selectedCategoryId);
  const selectedTypeId = useWorkpiecesState((s) => s.selectedTypeId);
  const phase = useWorkpiecesState((s) => s.phase);
  const direction = useWorkpiecesState((s) => s.direction);
  const originRect = useWorkpiecesState((s) => s.originRect);

  const selectedProductId = useWorkpiecesState((s) => s.selectedProductId);
  const detailViewMode = useWorkpiecesState((s) => s.detailViewMode);

  // Функция для локализации названия категории
  const localizeCategory = (category: WorkpieceCategory): WorkpieceCategory => ({
    ...category,
    title: t.categoryTitle(category),
  });

  useEffect(() => {
    if (categories) {
      setCategories(categories.map(localizeCategory));
    } else if (!initialized) {
      setCategories(mockCategories.map(localizeCategory));
    }
  }, [categories, initialized, setCategories]);

  useEffect(() => () => clearNavigationTimers(), []);

  const list = categories ?? storedCategories;
  const activeCategory = list.find((c) => c.id === selectedCategoryId) ?? list[0];
  const activeType =
    activeCategory?.types.find((item) => item.id === selectedTypeId) ??
    activeCategory?.types[0];

  // Определение фаз и направлений
  const isLevel1Exiting = currentLevel === 1 && phase === "exiting" && direction === "forward";
  const isLevel1Entering = currentLevel === 1 && phase === "entering" && direction === "backward";

  const isClosingBack = currentLevel === 2 && phase === "exiting" && direction === "backward";
  const isLevel2Exiting = currentLevel === 2 && phase === "exiting" && direction === "forward";

  const isLevel3Exiting = currentLevel === 3 && phase === "exiting" && direction === "backward";
  const isLevel3Entering = currentLevel === 3 && phase === "entering" && direction === "forward";

  // Определение представления для отображения
  const renderLevel = (level: WorkpiecesLevel) => {

    // Первый уровень
    if (level === 1) {
      return (
        <Level1GridView
          categories={list}
          selectedCategoryId={selectedCategoryId}
          isExiting={isLevel1Exiting}
          isEntering={isLevel1Entering}
          originRect={originRect}
          onSelectCategory={selectCategory}
        />
      );
    }

    if (!activeCategory) return null;

    // Второй уровень
    if (level === 2) {
      return (
        <Level2ButterflyView key={activeCategory.id}
          category={activeCategory}
          isClosing={isClosingBack}
          isExiting={isLevel2Exiting}
          isBusy={phase !== "idle"}
          onBack={goBack}
          onSelectType={(typeId) => {
            selectProductType(typeId);
            onSelectType?.(activeCategory.id, typeId);
          }}
        />
      );
    }

    if (!activeType) return null;

    // Третий уровень
    const products = activeType.products ?? [];
    return (
      <Level3DetailView key={activeType.id}
        typeItem={activeType}
        products={products}
        selectedProductId={selectedProductId}
        viewMode={detailViewMode}
        isExiting={isLevel3Exiting}
        isEntering={isLevel3Entering}
        isBusy={phase !== "idle"}
        onBack={goBack}
        onSelectProduct={selectProduct}
        onChangeViewMode={setDetailViewMode}
        onAddToProject={(productId) => {
          addProductToProject(productId);
         // onAddToProject?.(activeCategory.id, activeType.id, productId);
        }}
      />
    );
  };

  return (
    <StageViewport ariaLabel={t.str("labels.catalogAria")}
      backdropStyle={{ background: "var(--wp-stage-gradient)" }}
      className={className}
    >
      <AnimatedLayer role="current" phase={phase}>
        {renderLevel(currentLevel)}
      </AnimatedLayer>
    </StageViewport>
  );
}

export default Workpieces;