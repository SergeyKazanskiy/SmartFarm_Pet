import React, { memo } from "react";
import { DashboardSectionConfig } from "../types/dashboard";
import { DashboardGrid } from "./DashboardGrid";

export const DashboardSection = memo(function DashboardSection({
  section,
}: {
  section: DashboardSectionConfig;
}) {
  return (
    <section className="space-y-3">
      {section.title && (
        <div className="border-b border-slate-800/80 pb-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
            {section.title}
          </h2>
          {section.description && (
            <p className="text-xs text-slate-500">{section.description}</p>
          )}
        </div>
      )}
      <DashboardGrid widgets={section.widgets} />
    </section>
  );
});