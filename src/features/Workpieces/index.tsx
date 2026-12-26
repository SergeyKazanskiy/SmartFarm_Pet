"use client";

// Публичный API и оркестратор фичи Workpieces (простой цикл 1 <-> 2).

import { useEffect } from "react";
import { CATEGORY_GRADIENT_LIGHT } from "./types";
import type { WorkpiecesLevel, WorkpiecesProps } from "./types";
import { useWorkpiecesData } from "./stores/useWorkpiecesData";
import { useWorkpiecesState } from "./stores/useWorkpiecesState";
import { navigationActions } from "./stores/actions";
import { mockCategories } from "./tests/mockData";
import { StageViewport } from "./components/StageViewport";
import { AnimatedLayer } from "./components/AnimatedLayer";
import { Level1GridView } from "./views/Level1GridView";
import { Level2ButterflyView } from "./views/Level2ButterflyView";
import { useTranslations } from "./hooks/useTranslations";

export { useWorkpiecesData } from "./stores/useWorkpiecesData";
export { useWorkpiecesState } from "./stores/useWorkpiecesState";
export type {
  WorkpiecesProps,
  WorkpieceCategory,
  ProductTypeItem,
  WorkpiecesLevel,
} from "./types";

export function Workpieces({ className, categories, onSelectType }: WorkpiecesProps) {
  const t = useTranslations();

  const storedCategories = useWorkpiecesData((s) => s.categories);
  const initialized = useWorkpiecesData((s) => s.initialized);
  const setCategories = useWorkpiecesData((s) => s.setCategories);

  const currentLevel = useWorkpiecesState((s) => s.currentLevel);
  const selectedCategoryId = useWorkpiecesState((s) => s.selectedCategoryId);
  const phase = useWorkpiecesState((s) => s.phase);
  const direction = useWorkpiecesState((s) => s.direction);
  const originRect = useWorkpiecesState((s) => s.originRect);

  useEffect(() => {
    if (categories) {
      setCategories(categories);
    } else if (!initialized) {
      setCategories(mockCategories);
    }
  }, [categories, initialized, setCategories]);

  useEffect(() => () => navigationActions.clearNavigationTimers(), []);

  const list = categories ?? storedCategories;
  const activeCategory = list.find((c) => c.id === selectedCategoryId) ?? list[0];

  const isLevel1Exiting = currentLevel === 1 && phase === "exiting" && direction === "forward";
  const isLevel1Entering = currentLevel === 1 && phase === "entering" && direction === "backward";
  const isClosingBack = currentLevel === 2 && phase === "exiting" && direction === "backward";

  const renderLevel = (level: WorkpiecesLevel) => {
    if (level === 1) {
      return (
        <Level1GridView
          categories={list}
          selectedCategoryId={selectedCategoryId}
          isExiting={isLevel1Exiting}
          isEntering={isLevel1Entering}
          originRect={originRect}
          onSelectCategory={navigationActions.selectCategory}
        />
      );
    }

    if (!activeCategory) return null;

    return (
      <Level2ButterflyView
        key={activeCategory.id}
        category={activeCategory}
        isClosing={isClosingBack}
        isBusy={phase !== "idle"}
        onBack={navigationActions.goBack}
        onSelectType={(typeId) => {
          useWorkpiecesState.getState().setPatch({ selectedTypeId: typeId });
          onSelectType?.(activeCategory.id, typeId);
        }}
      />
    );
  };

  return (
    <StageViewport
      ariaLabel={t.str("labels.catalogAria")}
      backdropStyle={{ background: CATEGORY_GRADIENT_LIGHT }}
      className={className}
    >
      <AnimatedLayer role="current" phase={phase}>
        {renderLevel(currentLevel)}
      </AnimatedLayer>
    </StageViewport>
  );
}

export default Workpieces;