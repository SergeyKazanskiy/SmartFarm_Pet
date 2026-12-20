import React, { memo } from "react";
import { DashboardJsonConfig } from "./types/dashboard";
import { DashboardProvider } from "./views/DashboardContext";
import { DashboardSection } from "./views/DashboardSection";
import { AlertModal } from "./modals/AlertModal";

export interface DashboardProps {
  config: DashboardJsonConfig;
  dataSources: Record<string, Record<string, unknown>[]>;
  className?: string;
}

export const Dashboard = memo(function Dashboard({
  config,
  dataSources,
  className = "",
}: DashboardProps) {
  if (!config || !config.sections) {
    return <div className="p-6 text-slate-500 text-xs">Конфигурация Dashboard отсутствует</div>;
  }

  return (
    <DashboardProvider dataSources={dataSources}>
      <div className={`min-h-screen bg-slate-950 p-6 text-slate-100 space-y-8 ${className}`}>
        {/* Заголовок страницы */}
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-50">{config.title}</h1>
          {config.subtitle && <p className="text-xs text-slate-400 mt-1">{config.subtitle}</p>}
        </div>

        {/* Зоны (Sections) */}
        <div className="space-y-8">
          {config.sections.map((section) => (
            <DashboardSection key={section.id} section={section} />
          ))}
        </div>

        {/* Глобальное модальное окно */}
        <AlertModal />
      </div>
    </DashboardProvider>
  );
});

export default Dashboard;