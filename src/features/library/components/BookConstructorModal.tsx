"use client";

import { useLibraryState } from "../stores/useLibraryState";
import { useLibraryData } from "../stores/useLibraryData";
import { useLibraryLabels } from "../hooks/useLibraryLabels";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { addBook } from "../stores/actions/library.actions";
import { cn } from "@/utils/cn";

/**
 * Содержимое модалки конструктора книги.
 * Режим create: кнопка «Создать» добавляет книгу «Book N» с цветом из палитры.
 * Режимы view/edit: пока заглушка.
 *
 * ВАЖНО: не сбрасываем constructorTarget в unmount-cleanup — в React 18 StrictMode
 * cleanup запускается сразу после mount (fake unmount), что очищало бы target
 * ещё до того, как пользователь нажмёт кнопку.
 */

interface Props {
  // Пусто — всё берём из useLibraryState
}

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
];

export function BookConstructorModal(_: Props) {
  const labels = useLibraryLabels();
  const mode = useLibraryState((s) => s.constructorMode);
  const target = useLibraryState((s) => s.constructorTarget);
  const bookshelves = useLibraryData((s) => s.bookshelves);
  const closeOverlay = useOverlayStore((s) => s.closeOverlay);

  const handleCreate = () => {
    if (mode !== "create" || !target?.bookshelfId || !target?.shelfId) return;

    // Сквозной номер: считаем все книги в библиотеке
    const totalBooks = bookshelves.reduce(
      (sum, b) => sum + b.shelves.reduce((s, sh) => s + sh.books.length, 0),
      0,
    );
    const nextNum = totalBooks + 1;

    addBook(target.bookshelfId, target.shelfId, {
      title: `Book ${nextNum}`,
      color: COLORS[totalBooks % COLORS.length],
      createdAt: new Date().toLocaleDateString("ru-RU"),
    });

    closeOverlay();
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Текст-заглушка: полноценная форма появится позже */}
      <p className="text-sm text-muted-foreground">{labels.bookConstructorStub}</p>

      {/* Кнопка «Создать» — только в режиме создания */}
      {mode === "create" && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleCreate}
            className={cn(
              "px-3 py-1.5 text-xs rounded-[var(--radius-md)]",
              "bg-primary text-primary-foreground",
              "hover:opacity-90",
            )}
            data-interactive
          >
            {labels.bookConstructorSubmit}
          </button>
        </div>
      )}
    </div>
  );
}