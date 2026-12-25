"use client";

// Демо-страница фичи «DesignWorkspace»: переключатель режима + сама фича.
// Используется для проверки в браузере (не для продакшена).

import { useState } from "react";
import type { WorkspaceMode, DesignAsset } from "../types";
import { DesignWorkspace } from "../index";
import { mockDesignAsset } from "./mockDataSources";
import { cn } from "@/utils/cn";

/**
 * Тестовая обёртка: выбор режима (edit/work/view) + рендер фичи.
 */

interface Props {
  asset?: DesignAsset; // Внешний объект (по умолчанию — мок)
}

const MODES: { value: WorkspaceMode; label: string }[] = [
  { value: "edit", label: "Edit (инженер)" },
  { value: "work", label: "Work (проектировщик)" },
  { value: "view", label: "View (клиент)" },
];

export function TestDesignWorkspace({ asset = mockDesignAsset }: Props) {
  const [mode, setMode] = useState<WorkspaceMode>("work");

  return (
    <div className="flex flex-col w-full h-[100dvh] bg-background text-foreground">
      {/* Панель переключения режима */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
        <span className="text-xs text-muted-foreground">Режим:</span>
        {MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => setMode(m.value)}
            className={cn(
              "px-3 py-1 text-xs rounded-[var(--radius-sm)] border border-border",
              "transition-colors duration-fast",
              mode === m.value
                ? "bg-primary text-primary-foreground"
                : "bg-surface text-foreground hover:bg-accent",
            )}
            data-interactive
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Фича */}
      <div className="flex-1 min-h-0">
        <DesignWorkspace
          mode={mode}
          asset={asset}
          onSave={(a) => console.log("onSave", a)}
        />
      </div>
    </div>
  );
}

export default TestDesignWorkspace;