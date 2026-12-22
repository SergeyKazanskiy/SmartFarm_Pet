"use client";

// Публичный API фичи «Библиотека».
// Компонент Library грузит исходные данные из mockData (пока нет API) один раз
// при первом монтировании и рендерит LibraryView.

import { useEffect } from "react";
import { useLibraryData } from "./stores/useLibraryData";
import { LibraryView } from "./views/LibraryView";
import { mockLibraryData } from "./tests/mockData";

// Реэкспорт публичных сущностей
export { useLibraryData } from "./stores/useLibraryData";
export { useLibraryState } from "./stores/useLibraryState";
export type { BookshelfData, ShelfData, BookData, ShelfTitleKey } from "./types";
export { SHELF_TITLE_ORDER } from "./types";

/**
 * Главный компонент фичи: загружает mockData при первом монтировании
 * (флаг _initialized защищает от перезагрузки при повторных монтированиях,
 * например при навигации между страницами) и рендерит LibraryView.
 */
export function Library() {
  useEffect(() => {
    // TODO: заменить на загрузку с сервера (fetch / server action)
    if (!useLibraryData.getState()._initialized) {
      useLibraryData.getState()._loadInitial(mockLibraryData);
    }
  }, []);

  return <LibraryView />;
}

export default Library;