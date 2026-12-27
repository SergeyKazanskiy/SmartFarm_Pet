/* Действия 3-го уровня каталога (навигация по списку продуктов и режим 2D/3D) */

import type { DetailViewMode } from "../../types";
import { useWorkpiecesState } from "../useWorkpiecesState";

/** Выбирает продукт в левом списке aside. */
export function selectProduct(productId: string) {
  useWorkpiecesState.getState().setPatch({ selectedProductId: productId });
}

/** Переключает режим просмотра 2D / 3D. */
export function setDetailViewMode(mode: DetailViewMode) {
  useWorkpiecesState.getState().setPatch({ detailViewMode: mode });
}

/** Добавляет выбранный продукт в проект (задел под интеграцию с проектами). */
export function addProductToProject(productId: string) {
  void productId;
}