"use client";

import { useRef } from "react";
import { ImageIcon } from "../../../ProcessShared/components/icons";
import { cn } from "@/utils/cn";

/**
 * Поле загрузки изображения.
 * В MVP — имитация: получаем имя файла и сохраняем путь.
 * Реальная загрузка (blob → сервер) — вне MVP.
 */

interface Props {
  value: string;                 // Текущий путь (например, "/uploads/foo.png")
  onChange: (v: string) => void; // Колбэк изменения
  disabled?: boolean;            // Неактивно
  className?: string;            // Доп. классы
}

export function FileUploadField({ value, onChange, disabled, className }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handlePick = () => inputRef.current?.click();
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // В MVP просто сохраняем имя (в будущем — реальная загрузка)
    onChange(`/uploads/${file.name}`);
    e.target.value = "";
  };

  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={handlePick}
        className={cn(
          "flex items-center gap-sm px-2.5 py-1.5 rounded-[var(--radius-sm)]",
          "border border-border bg-background text-foreground text-xs",
          "hover:border-primary transition-colors",
          disabled && "opacity-60 cursor-not-allowed",
        )}
      >
        <ImageIcon className="w-[1em] h-[1em]" />
        <span className="truncate">{value || "Загрузить изображение"}</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}