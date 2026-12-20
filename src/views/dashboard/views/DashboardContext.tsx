import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { DashboardFilterState, AlertModalContent } from "../types/dashboard";

interface DashboardContextType {
  filters: DashboardFilterState;
  setFilters: React.Dispatch<React.SetStateAction<DashboardFilterState>>;
  dataSources: Record<string, Record<string, unknown>[]>;
  activeModalId: string | null;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export const DashboardProvider = ({
  children,
  dataSources,
  initialFilters,
}: {
  children: ReactNode;
  dataSources: Record<string, Record<string, unknown>[]>;
  initialFilters?: Partial<DashboardFilterState>;
}) => {
  const [filters, setFilters] = useState<DashboardFilterState>({
    dateRange: ["2026-07-01", "2026-07-29"],
    plantId: "plant-1",
    ...initialFilters,
  });

  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const openModal = useCallback((modalId: string) => {
    setActiveModalId(modalId);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalId(null);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        filters,
        setFilters,
        dataSources,
        activeModalId,
        openModal,
        closeModal,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboardContext должен использоваться внутри DashboardProvider");
  return ctx;
};