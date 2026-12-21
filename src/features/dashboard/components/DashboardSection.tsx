import { DashboardSectionConfig } from "../types/dashboard";
import { DashboardGrid } from "./DashboardGrid";

/**
 * Секция дашборда: заголовок + сетка виджетов.
 */

interface Props {
  section: DashboardSectionConfig;
}

export function DashboardSection({ section }: Props) {
  return (
    <section className="space-y-3">
      {/* Заголовок секции (опционально) */}
      {section.title && (
        <div className="border-b border-border pb-2">
          <h2 className="text-sm font-[var(--font-weight-bold)] uppercase tracking-wider text-foreground">
            {section.title}
          </h2>
          {section.description && (
            <p className="text-xs text-muted-foreground">{section.description}</p>
          )}
        </div>
      )}

      {/* Сетка виджетов */}
      <DashboardGrid widgets={section.widgets} />
    </section>
  );
}