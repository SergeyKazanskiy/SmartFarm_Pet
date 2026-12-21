"use client";

import { useState } from "react";
import { Dashboard } from "../index";
import { dataSources } from "./mockDataSources";

// Конфиги всех 8 дашбордов (положить в tests/configs/)
import dashProd01 from "./configs/dash-prod-01.config.json";
import dashProd02 from "./configs/dash-prod-02.config.json";
import dashProd03 from "./configs/dash-prod-03.config.json";
import dashProd04 from "./configs/dash-prod-04.config.json";
import dashProd05 from "./configs/dash-prod-05.config.json";
import dashProd06 from "./configs/dash-prod-06.config.json";
import dashProd07 from "./configs/dash-prod-07.config.json";
import dashProd08 from "./configs/dash-prod-08.config.json";

/**
 * Демо-страница Dashboard: 8 кнопок для переключения между дашбордами.
 * Каждый конфиг рендерится поверх общих mockDataSources.
 */

// Реестр демо-дашбордов
const DASHBOARDS = [
  { code: "DASH-PROD-01", title: "Производственные заказы",           config: dashProd01 },
  { code: "DASH-PROD-02", title: "Выполнение нарядов в срок",         config: dashProd02 },
  { code: "DASH-PROD-03", title: "Технологическая матрица",           config: dashProd03 },
  { code: "DASH-PROD-04", title: "Спецификации изделий (BOM)",        config: dashProd04 },
  { code: "DASH-PROD-05", title: "Контроль качества",                 config: dashProd05 },
  { code: "DASH-PROD-06", title: "Анализ технологических параметров", config: dashProd06 },
  { code: "DASH-PROD-07", title: "Загруженность рабочих центров",     config: dashProd07 },
  { code: "DASH-PROD-08", title: "Перерасход материалов",             config: dashProd08 },
];

// Классы для кнопки-таба (активная / неактивная)
const BTN_ACTIVE   = "rounded-[var(--radius-md)] bg-primary px-3 py-1.5 text-xs font-[var(--font-weight-medium)] text-primary-foreground transition-colors duration-fast";
const BTN_INACTIVE = "rounded-[var(--radius-md)] border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground hover:bg-secondary transition-colors duration-fast";

export function DashboardTestPage() {
  // Индекс активного дашборда
  const [activeIdx, setActiveIdx] = useState(0);
  const active = DASHBOARDS[activeIdx];

  return (
    <div className="bg-background text-foreground">

      {/* Панель выбора дашборда — sticky сверху */}
      <div className="sticky top-0 z-20 border-b border-border bg-surface px-6 py-3 shadow-[var(--shadow-sm)]">
        {/* Кнопки дашбордов */}
        <div className="flex flex-wrap items-center gap-2">
          {DASHBOARDS.map((d, idx) => (
            <button
              key={d.code}
              onClick={() => setActiveIdx(idx)}
              className={idx === activeIdx ? BTN_ACTIVE : BTN_INACTIVE}
            >
              {d.code}
            </button>
          ))}
        </div>

        {/* Название активного дашборда */}
        <div className="mt-2 text-xs text-muted-foreground">
          {active.title}
        </div>
      </div>

      {/* Активный дашборд. as any — потому что IndicatorWidgetConfig/ChartJsonConfig
          пока не полностью совпадают с типами Dashboard, а сами виджеты уже работают. */}
      <Dashboard
        key={active.code}                          // key — чтобы при смене дашборда сбрасывались локальные стейты виджетов
        config={active.config as any}
        dataSources={dataSources}
      />
    </div>
  );
}

export default DashboardTestPage;