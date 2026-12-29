"use client";

import { useEffect } from "react";
import "@xyflow/react/dist/style.css";
import { useModelDesignerData } from "./stores/useModelDesignerData";
import { createDefaultGroupWithTable } from "./stores/actions";
import { DesignerModeBar } from "./components/DesignerModeBar";
import { CanvasView } from "./views/CanvasView";
import { PropertiesView } from "./views/PropertiesView";
import { useTranslations } from "./hooks/useTranslations";
import { MOCK_EDGES, MOCK_GROUPS, MOCK_TABLES } from "./tests/mockData";
import type { SchemaEdge, SchemaGroup, SchemaTable } from "./types/models";
import { cn } from "@/utils/cn";

/**
 * Публичный API и оркестратор фичи ModelDesigner:
 * загружает данные (или создаёт пустую группу с одной таблицей), переключает режимы edit/view.
 */

interface Props {
  initialGroups?: SchemaGroup[]; // Начальные группы
  initialTables?: SchemaTable[]; // Начальные таблицы
  initialEdges?: SchemaEdge[]; // Начальные связи
  useMock?: boolean; // Загружать ли mockData при монтировании
  className?: string; // Дополнительные классы корневого контейнера
}

export default function ModelDesigner({
  initialGroups,
  initialTables,
  initialEdges,
  useMock = true,
  className,
}: Props) {
  const { str } = useTranslations();
  const setSchema = useModelDesignerData((s) => s.setSchema);

  useEffect(() => {
    if (initialGroups && initialGroups.length > 0) {
      setSchema(initialGroups, initialTables ?? [], initialEdges ?? []);
      return;
    }

    if (useMock) {
      setSchema(MOCK_GROUPS, MOCK_TABLES, MOCK_EDGES);
      return;
    }

    const { group, table } = createDefaultGroupWithTable(
      str("group.defaultTitle"),
      str("table.defaultTitle"),
    );
    setSchema([group], [table], []);
  }, [initialGroups, initialTables, initialEdges, useMock, setSchema, str]);

  return (
    <section
      className={cn(
        "flex flex-col w-full h-full bg-background text-foreground overflow-hidden",
        className,
      )}
    >
      {/* Шапка */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface">
        <span className="text-sm font-[var(--font-weight-semibold)]">ModelDesigner</span>
        <DesignerModeBar />
      </header>

      {/* Тело */}
      <div className="flex flex-1 min-h-0">
        <CanvasView />
        <PropertiesView />
      </div>
    </section>
  );
}

export * from "./types/models";
export * from "./types/types";