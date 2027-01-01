// features/ProcessStage/components/ModalShell.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ModalHeader } from "./ModalHeader";
import { cn } from "@/utils/cn";

/**
 * Базовая оболочка модалки через портал в body.
 * Закрытие: клик по backdrop, ESC, кнопка в ModalHeader.
 */

interface Props {
  title: string;         // Заголовок
  onClose: () => void;   // Закрыть
  children: ReactNode;   // Тело
  className?: string;    // Доп. классы панели
}

export function ModalShell({ title, onClose, children, className }: Props) {
  const [mounted, setMounted] = useState(false); // Признак клиентского монтирования

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Панель */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "relative overlay-modal-in",
          "w-full max-w-[520px] max-h-[80vh] flex flex-col",
          "bg-popover text-foreground border border-border",
          "rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]",
          className,
        )}
      >
        <ModalHeader title={title} onClose={onClose} />
        <div className="flex flex-col gap-md px-5 py-4 overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body,
  );
}