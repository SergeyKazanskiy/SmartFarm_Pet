"use client";

import { DashboardJsonConfig } from "./types/dashboard";
import { DashboardProvider } from "./stores/DashboardContext";
import { DashboardSection } from "./components/DashboardSection";
import { AlertModal } from "./components/AlertModal";
import { useDashboardLabels } from "./hooks/useDashboardLabels";

// Публичный API фичи
export type {
  DashboardJsonConfig, DashboardSectionConfig, DashboardFilterState,
  WidgetType, SectionType, BaseWidgetConfig,
  IndicatorWidgetConfig, AlertWidgetConfig, AlertModalContent,
} from "./types/dashboard";
export { getWidgetComponent, registerWidget } from "./registry/widgetRegistry";
export { useDashboardContext, DashboardProvider } from "./stores/DashboardContext";
export { formatValue } from "./utils/formatting";

/**
 * Dashboard: собирает секции из конфига, рендерит сетку виджетов
 * и глобальную модалку Alert. Оборачивает всё в DashboardProvider.
 */

interface Props {
  config: DashboardJsonConfig;
  dataSources: Record<string, Record<string, unknown>[]>;
  className?: string;
}

export function Dashboard({ config, dataSources, className = "" }: Props) {
  const labels = useDashboardLabels();

  // Защита от отсутствующего конфига
  if (!config || !config.sections) {
    return <div className="p-6 text-muted-foreground text-xs">{labels.missingConfig}</div>;
  }

  return (
    <DashboardProvider dataSources={dataSources}>
      <div className={`min-h-screen bg-background p-6 text-foreground space-y-8 ${className}`}>

        {/* Заголовок страницы */}
        <div>
          <h1 className="text-xl font-[var(--font-weight-bold)] tracking-tight text-foreground">
            {config.title}
          </h1>
          {config.subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{config.subtitle}</p>
          )}
        </div>

        {/* Секции (зоны дашборда) */}
        <div className="space-y-8">
          {config.sections.map((section) => (
            <DashboardSection key={section.id} section={section} />
          ))}
        </div>

        {/* Глобальная модалка Alert — рендерится один раз */}
        <AlertModal />
      </div>
    </DashboardProvider>
  );
}

export default Dashboard;