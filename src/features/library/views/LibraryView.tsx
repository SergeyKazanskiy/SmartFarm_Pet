"use client";

import { useEffect } from "react";
import { useLibraryData } from "../stores/useLibraryData";
import { useLibraryState } from "../stores/useLibraryState";
import { Bookshelf } from "../widgets/Bookshelf";
import { BookMenu } from "../components/BookMenu";
import { cn } from "@/utils/cn";

/**
 * Композиция фичи: горизонтальный ряд шкафов фиксированной ширины (1/3 экрана).
 * Сверху — отступ 60px под Navbar. При >3 шкафах — горизонтальный скролл.
 * Модалки рендерит PopupWrapper, здесь только popup-меню книги (позиционируется само).
 */

interface Props {
  className?: string;        // Доп. классы
}

export function LibraryView({ className }: Props) {
  const bookshelves = useLibraryData((s) => s.bookshelves);
  const menuTarget = useLibraryState((s) => s.menuTarget);
  const closeMenu = useLibraryState((s) => s.closeMenu);

  // Клик вне меню — закрыть popup
  useEffect(() => {
    if (!menuTarget) return;
    const onDown = () => closeMenu();
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [menuTarget, closeMenu]);

  return (
    <div
      className={cn(
        "relative h-dvh w-full overflow-hidden pt-[60px] px-4 pb-4",
        "bg-background text-foreground",
        className,
      )}
      style={{
        backgroundImage:
          "var(--library-wallpaper, url('/images/library/wallpaper.jpg'))",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Горизонтальный ряд шкафов */}
      <div className="flex gap-sm h-full overflow-x-auto">
        {bookshelves.map((b) => (
          <Bookshelf
            key={b.id}
            bookshelf={b}
            className="h-full shrink-0 w-[calc((100vw-48px)/3)]"
          />
        ))}
      </div>

      {/* Popup-меню книги (позиционируется по anchor внутри BookMenu) */}
      <BookMenu />
    </div>
  );
}