"use client";

import type { ReactNode } from "react";
import { IconButton } from "@/components/icons/icon-button";
import { cn } from "@/utils/cn";

/*
TokenRow — компонент, который отображает строку с токеном (настройкой) в панели настроек.
Показывает название токена, индикатор изменения и кнопку сброса при изменении.
*/

interface TokenRowProps {
  label: string;
  isModified: boolean;
  onReset: () => void;
  resetLabel: string;
  modifiedLabel: string;
  preview?: ReactNode;
  children: ReactNode;
}

export function TokenRow({ label, isModified, onReset, resetLabel, modifiedLabel, preview, children }: TokenRowProps) {
  return (
    <div className="flex flex-col gap-2 py-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {preview}
          <span
            className={cn(
              "truncate text-sm",
              isModified
                ? "text-[var(--color-foreground)]"
                : "text-[var(--color-muted-foreground)]",
            )}
          >
            {label}
          </span>
          {isModified && (
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
              aria-label={modifiedLabel}
            />
          )}
        </div>
        {isModified && (
          <IconButton
            name="undo"
            label={resetLabel}
            size={14}
            buttonSize={24}
            onClick={onReset}
          />
        )}
      </div>
      {children}
    </div>
  );
}