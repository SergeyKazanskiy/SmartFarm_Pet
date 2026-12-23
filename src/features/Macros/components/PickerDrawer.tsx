"use client";

import type { MacroBookData, PickerCatalogData } from "../types";
import { useMacrosState } from "../stores/useMacrosState";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { commitPickerBook } from "../stores/actions/macros.actions";
import { PICKER_HEADER_BG_IMAGE, MACRO_SHELF_BG_IMAGE } from "../types";
import { BookCard } from "./BookCard";
import { CloseIcon } from "./icons";
import { cn } from "@/utils/cn";

/**
 * Выезжающий шкаф-пикер (1 шкаф, 1 полка «Учебники»).
 * Сверху справа: «Добавить» / «Заменить» + «Закрыть».
 * При выборе книги снизу выезжает панель свойств, сжимая область шкафа.
 */

interface Props {
  catalog: PickerCatalogData; // Данные шкафа-пикера
  onAddBook?: (macroId: string, book: MacroBookData) => void; // Внешний колбэк добавления
  onReplaceBook?: (macroId: string, oldBookId: string, book: MacroBookData) => void; // Внешний колбэк замены
}

export function PickerDrawer({ catalog, onAddBook, onReplaceBook }: Props) {
  const labels = useMacrosLabels();
  const picker = useMacrosState((s) => s.picker);
  const selectPickerBook = useMacrosState((s) => s.selectPickerBook);
  const closePicker = useMacrosState((s) => s.closePicker);

  if (!picker) return null;

  const selectedBook = catalog.books.find((b) => b.id === picker.selectedBookId);
  const actionLabel = picker.mode === "replace" ? labels.pickerReplace : labels.pickerAdd;

  return (
    <aside
      data-material="glass-frosted"
      className={cn(
        "flex flex-col h-full min-h-0 w-full",
        "border-l border-border bg-surface text-foreground",
      )}
    >
      {/* Шапка шкафа-пикера */}
      <div
        className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border shrink-0"
        //style={{ backgroundImage: PICKER_HEADER_BG_IMAGE, backgroundSize: "cover" }}
      >
        <span className="text-sm font-[var(--font-weight-semibold)] truncate">
          {catalog.shelfTitle}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!selectedBook}
            onClick={() => {
              if (selectedBook) commitPickerBook(selectedBook, { onAddBook, onReplaceBook });
            }}
            className={cn(
              "raised-button px-3 py-1 text-xs rounded-[var(--radius-sm)]",
              "bg-primary text-primary-foreground",
              "disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed",
            )}
            data-interactive
          >
            {actionLabel}
          </button>

          <button
            type="button"
            aria-label={labels.pickerClose}
            onClick={closePicker}
            className={cn(
              "flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)]",
              "border border-border bg-secondary text-secondary-foreground",
              "hover:bg-accent hover:text-accent-foreground cursor-pointer",
            )}
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Тело: одна полка с книгами (сжимается при открытии панели свойств) */}
      <div className="flex-1 min-h-0 overflow-y-auto p-1">
        {catalog.books.length === 0 ? (
          <div className="text-xs text-muted-foreground">{labels.emptyPicker}</div>
        ) : (
          <div
            className="flex flex-wrap gap-2"
            //style={{ backgroundImage: MACRO_SHELF_BG_IMAGE, backgroundSize: "cover" }}
          >
            {catalog.books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                readOnly
                isSelected={book.id === picker.selectedBookId}
                onSelect={() => selectPickerBook(book.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Панель свойств выбранного учебника (выезжает снизу после выбора книги) */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: selectedBook ? "1fr" : "0fr",
          transition: "grid-template-rows var(--duration-normal) var(--ease-in-out-soft)",
        }}
        className="shrink-0"
      >
        <div className="min-h-0 overflow-hidden">
          {selectedBook && (
            <div className="border-t border-border bg-popover text-popover-foreground px-3 py-2 max-h-[220px] overflow-y-auto">
              <div className="text-xs font-[var(--font-weight-semibold)] mb-1.5">
                {labels.pickerPropertiesTitle}: {selectedBook.title}
              </div>

              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                <dt className="text-muted-foreground">{labels.pickerCode}:</dt>
                <dd className="truncate">{selectedBook.code ?? labels.typeEmpty}</dd>

                <dt className="text-muted-foreground">{labels.pickerCreatedAt}:</dt>
                <dd className="truncate">{selectedBook.createdAt}</dd>

                <dt className="text-muted-foreground">{labels.pickerTypeDependency}:</dt>
                <dd className="truncate">{selectedBook.typeDependency || labels.pickerTypeAny}</dd>

                <dt className="text-muted-foreground">{labels.pickerDescription}:</dt>
                <dd className="break-words">{selectedBook.description ?? labels.typeEmpty}</dd>
              </dl>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}