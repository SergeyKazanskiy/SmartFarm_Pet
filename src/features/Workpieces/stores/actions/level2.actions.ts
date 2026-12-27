/* Действия 2-го уровня каталога («бабочка» с типами продуктов) */

import { EXIT_DURATION_MS } from "../../types";
import { useWorkpiecesData } from "../useWorkpiecesData";
import { useWorkpiecesState } from "../useWorkpiecesState";
import { scheduleNavigation } from "./timers";

/** Переход 2 -> 3: выбирает первый продукт типа по умолчанию и открывает 3-й уровень. */
export function selectProductType(typeId: string) {
  const { currentLevel, phase, selectedCategoryId, setPatch } = useWorkpiecesState.getState();
  if (phase !== "idle" || currentLevel !== 2) return;

  const categories = useWorkpiecesData.getState().categories;
  const category = categories.find((c) => c.id === selectedCategoryId) ?? categories[0];
  const typeItem = category?.types.find((t) => t.id === typeId);
  const firstProductId = typeItem?.products[0]?.id ?? null;

  setPatch({
    selectedTypeId: typeId,
    selectedProductId: firstProductId, // По умолчанию выбран первый элемент
    detailViewMode: "2d", // Стартуем с 2D-режима
    direction: "forward",
    phase: "exiting",
  });

  scheduleNavigation(() => {
    useWorkpiecesState.getState().setPatch({
      currentLevel: 3,
      phase: "entering",
    });

    scheduleNavigation(() => {
      useWorkpiecesState.getState().setPatch({ phase: "idle" });
    }, EXIT_DURATION_MS);
  }, EXIT_DURATION_MS);
}