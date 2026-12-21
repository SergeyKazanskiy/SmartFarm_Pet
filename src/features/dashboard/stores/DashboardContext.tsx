"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { DashboardFilterState } from "../types/dashboard";

/**
 * Контекст Dashboard: фильтры, источники данных, активная модалка.
 * Заменяет собой глобальный стор (провайдер оборачивает всё дерево).
 */

interface DashboardContextType {
  filters: DashboardFilterState;
  setFilters: React.Dispatch<React.SetStateAction<DashboardFilterState>>;
  dataSources: Record<string, Record<string, unknown>[]>;
  activeModalId: string | null;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

interface ProviderProps {
  children: ReactNode;
  dataSources: Record<string, Record<string, unknown>[]>;
  initialFilters?: Partial<DashboardFilterState>;
}

export function DashboardProvider({ children, dataSources, initialFilters }: ProviderProps) {
  // Фильтры (дата-диапазон + опциональные разрезы)
  const [filters, setFilters] = useState<DashboardFilterState>({
    dateRange: ["2026-07-01", "2026-07-29"],
    plantId: "plant-1",
    ...initialFilters,
  });

  // ID активной модалки (AlertModal)
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  return (
    <DashboardContext.Provider
      value={{
        filters,
        setFilters,
        dataSources,
        activeModalId,
        openModal: setActiveModalId,
        closeModal: () => setActiveModalId(null),
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboardContext() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboardContext должен использоваться внутри DashboardProvider");
  return ctx;
}