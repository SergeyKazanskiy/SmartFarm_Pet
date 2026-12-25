"use client";

import type { MacroBookData, PickerCatalogData } from "../types";
import { useMacrosData } from "../stores/useMacrosData";
import { PickerDrawer } from "../components/PickerDrawer";
import { cn } from "@/utils/cn";

/**
 * View выезжающего шкафа-пикера: берёт каталог из хранилища данных (или пропса)
 * и рендерит PickerDrawer.
 */

interface Props {
  className?: string; // Доп. классы
  catalog?: PickerCatalogData; // Внешний каталог пикера (опционально)
  onAddBook?: (macroId: string, book: MacroBookData) => void; // Добавление копии книги
  onReplaceBook?: (macroId: string, oldBookId: string, book: MacroBookData) => void; // Замена книги
}

export function PickerView({ className, catalog: externalCatalog, onAddBook, onReplaceBook }: Props) {
  const storeCatalog = useMacrosData((s) => s.catalog);
  const catalog = externalCatalog ?? storeCatalog;

  return (
    <div className={cn("h-full w-full min-h-0", className)}>
      <PickerDrawer
        catalog={catalog}
        onAddBook={onAddBook}
        onReplaceBook={onReplaceBook}
      />
    </div>
  );
}