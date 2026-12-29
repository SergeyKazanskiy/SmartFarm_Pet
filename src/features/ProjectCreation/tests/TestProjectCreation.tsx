"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { ProjectCreation } from "../index";
import type { RoleId } from "../types/types";

/**
 * Демо-страница для ручной проверки уровней 1–2, локализации и переходов.
 */

export function TestProjectCreation() {
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  const [lastRole, setLastRole] = useState<RoleId | null>(null);

  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      {/* Панель проверки */}
      {/* <div className="fixed top-4 right-4 z-50 flex items-center gap-xs rounded-[var(--radius-md)] border border-border bg-popover/90 backdrop-blur-md p-1.5 shadow-[var(--shadow-md)]">
        {(["ru", "en", "uk"] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            data-interactive
            onClick={() => setLanguage(lang)}
            className={cn(
              "px-2.5 py-1 rounded-[var(--radius-sm)] text-xs uppercase cursor-pointer",
              language === lang
                ? "bg-primary text-primary-foreground font-[var(--font-weight-semibold)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {lang}
          </button>
        ))}
        {lastRole && (
          <span className="px-2 text-xs text-muted-foreground">{lastRole}</span>
        )}
      </div> */}

      {/* Сцена фичи */}
      <ProjectCreation onRoleSelect={setLastRole} />
    </div>
  );
}