import React, { useState } from "react";
import { Chart } from "../widgets/Chart";
import { ChartJsonConfig } from "../widgets/Chart/types";

// ==========================================
// 1. ТЕСТОВЫЕ ИСТОЧНИКИ ДАННЫХ (DataSources)
// ==========================================
const mockDataSources: Record<string, Record<string, unknown>[]> = {
  // Динамика продаж по месяцам (Мульти-метрики)
  monthlySales: [
    { month: "Янв", revenue: 120000, orders: 320, profit: 35000, avgCheck: 375 },
    { month: "Фев", revenue: 145000, orders: 380, profit: 42000, avgCheck: 381 },
    { month: "Мар", revenue: 190000, orders: 450, profit: 58000, avgCheck: 422 },
    { month: "Апр", revenue: 165000, orders: 410, profit: 49000, avgCheck: 402 },
    { month: "Май", revenue: 210000, orders: 520, profit: 67000, avgCheck: 403 },
    { month: "Июн", revenue: 250000, orders: 610, profit: 82000, avgCheck: 409 },
    { month: "Июл", revenue: 230000, orders: 580, profit: 76000, avgCheck: 396 },
  ],

  // Распределение выручки по категориям
  categoryDistribution: [
    { category: "Электроника", sales: 450000, share: 45 },
    { category: "Одежда и обувь", sales: 250000, share: 25 },
    { category: "Бытовая техника", sales: 180000, share: 18 },
    { category: "Книги и товары", sales: 70000, share: 7 },
    { category: "Прочее", sales: 50000, share: 5 },
  ],

  // Метрики загрузки складов (WMS)
  warehouseMetrics: [
    { warehouse: "Склад Север", totalCapacity: 5000, occupied: 4200, reserved: 500 },
    { warehouse: "Склад Юг", totalCapacity: 3500, occupied: 2800, reserved: 400 },
    { warehouse: "Склад Центр", totalCapacity: 8000, occupied: 7600, reserved: 300 },
    { warehouse: "Склад Восток", totalCapacity: 4000, occupied: 1900, reserved: 800 },
  ],
};

// ==========================================
// 2. JSON КОНФИГУРАЦИИ ДИАГРАММ
// ==========================================

// 1. Line Chart (Линейный с двумя осями Y)
const lineChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "line",
  title: "Динамика выручки и заказов",
  subtitle: "Сравнение финансовых показателей и объема заказов",
  description: "Левая ось отвечает за выручку, правая за количество обработанных заказов",
  dataSource: "monthlySales",
  category: "month",
  showGrid: true,
  showLegend: true,
  leftAxis: {
    title: "Выручка",
    format: "currency",
    currencyCode: "UAH",
  },
  rightAxis: {
    title: "Заказы",
    format: "number",
    unit: "заказ.",
  },
  series: [
    { field: "revenue", label: "Выручка (грн)", yAxisId: "left", strokeWidth: 3 },
    { field: "orders", label: "Кол-во заказов", yAxisId: "right", color: "#38bdf8", strokeWidth: 2 },
  ],
};

// 2. Column Chart (Столбчатая диаграмма)
const columnChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "column",
  title: "Прибыль по месяцам",
  subtitle: "Чистая прибыль предприятия за полугодие",
  dataSource: "monthlySales",
  category: "month",
  leftAxis: { format: "currency", currencyCode: "UAH" },
  series: [
    { field: "profit", label: "Чистая прибыль", color: "#34d399" }
  ],
};

// 3. Stacked Column Chart (Сложенные столбцы)
const stackedColumnConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "stackedColumn",
  title: "Загрузка складов",
  subtitle: "Распределение занимаемого и зарезервированного объема",
  dataSource: "warehouseMetrics",
  category: "warehouse",
  stacked: true,
  leftAxis: { format: "number", unit: "м³" },
  series: [
    { field: "occupied", label: "Занятый объем", color: "#60a5fa" },
    { field: "reserved", label: "Зарезервировано", color: "#fbbf24" },
  ],
};

// 4. Horizontal Bar Chart (Горизонтальная диаграмма)
const horizontalBarConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "bar",
  title: "Продажи по категориям",
  subtitle: "Рейтинг категорий товаров по объему выручки",
  dataSource: "categoryDistribution",
  category: "category",
  leftAxis: { format: "currency", currencyCode: "UAH" },
  series: [
    { field: "sales", label: "Объем продаж", color: "#a78bfa" }
  ],
};

// 5. Area Chart (График с областью и градиентом)
const areaChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "area",
  title: "Средний чек (Тренды)",
  subtitle: "Плавное изменение размера среднего чека",
  dataSource: "monthlySales",
  category: "month",
  gradient: true,
  leftAxis: { format: "currency", currencyCode: "UAH" },
  series: [
    { field: "avgCheck", label: "Средняя сумма чека", color: "#22d3ee" }
  ],
};

// 6. Pie Chart (Круговая диаграмма)
const pieChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "pie",
  title: "Доли категорий в продажах",
  subtitle: "Процентное соотношение по категориям",
  dataSource: "categoryDistribution",
  category: "category",
  leftAxis: { format: "percent" },
  series: [
    { field: "share", label: "Доля (%)" }
  ],
};

// 7. Donut Chart (Кольцевая диаграмма)
const donutChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "donut",
  title: "Структура хранения складов",
  subtitle: "Относительный объем занимаемых ресурсов",
  dataSource: "warehouseMetrics",
  category: "warehouse",
  palette: ["#38bdf8", "#818cf8", "#c084fc", "#f472b6"],
  leftAxis: { format: "number", unit: "м³" },
  series: [
    { field: "occupied", label: "Занятые метры" }
  ],
};

// 8. Mixed / Composed Chart (Комбинированный график)
const mixedChartConfig: ChartJsonConfig = {
  type: "Chart",
  chartType: "mixed",
  title: "Сводный финансовый анализ (Mixed)",
  subtitle: "Комбинация выручки (Bar) и Прибыли (Line)",
  dataSource: "monthlySales",
  category: "month",
  leftAxis: { format: "currency", currencyCode: "UAH" },
  rightAxis: { format: "currency", currencyCode: "UAH" },
  drilldown: {
    targetField: "month",
    level: "month_detail",
  },
  series: [
    { field: "revenue", label: "Выручка", type: "column", yAxisId: "left", color: "#3b82f6" },
    { field: "profit", label: "Прибыль", type: "line", yAxisId: "right", color: "#10b981", strokeWidth: 3 },
  ],
};

// ==========================================
// 3. ОСНОВНОЙ КОМПОНЕНТ ДЕМОНСТРАЦИИ
// ==========================================
export const ChartDemo = () => {
  const [lastDrilldown, setLastDrilldown] = useState<string | null>(null);

  const handleDrilldown = (params: { level: string; value: unknown; row: Record<string, unknown> }) => {
    setLastDrilldown(`Уровень: ${params.level}, Значение: ${String(params.value)}`);
    console.log("Drilldown Payload:", params.row);
  };

  // Внедряем callback drilldown в конфигурацию
  const mixedConfigWithHandler: ChartJsonConfig = {
    ...mixedChartConfig,
    drilldown: {
      ...mixedChartConfig.drilldown!,
      onDrilldown: handleDrilldown,
    },
  };

  return (
    <div className="min-h-screen bg-background p-6 text-foreground font-sans">
      {/* Header */}
      <header className="mb-8 border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-foreground">Панель Аналитики & Визуализации</h1>
        <p className="text-sm text-foreground mt-1">
          Демонстрация работы UI-компонента <code className="text-primary">&lt;Chart /&gt;</code> на основе JSON-конфигураций.
        </p>
        {lastDrilldown && (
          <div className="mt-3 p-2 bg-cyan-primary/10 border border-primary/30 rounded text-xs text-primary">
            <strong>Последний Drilldown:</strong> {lastDrilldown}
          </div>
        )}
      </header>

      {/* Grid of Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Line Chart */}
        <Chart config={lineChartConfig} dataSources={mockDataSources} />

        {/* 2. Column Chart */}
        <Chart config={columnChartConfig} dataSources={mockDataSources} />

        {/* 3. Stacked Column */}
        <Chart config={stackedColumnConfig} dataSources={mockDataSources} />

        {/* 4. Horizontal Bar */}
        <Chart config={horizontalBarConfig} dataSources={mockDataSources} />

        {/* 5. Area Chart */}
        <Chart config={areaChartConfig} dataSources={mockDataSources} />

        {/* 6. Pie Chart */}
        <Chart config={pieChartConfig} dataSources={mockDataSources} />

        {/* 7. Donut Chart */}
        <Chart config={donutChartConfig} dataSources={mockDataSources} />

        {/* 8. Mixed Chart + Drilldown */}
        <Chart config={mixedConfigWithHandler} dataSources={mockDataSources} />
      </div>

      {/* Состояния Загрузки и Ошибки */}
      <section className="mt-10 border-t border-slate-800 pt-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Тестирование системных состояний</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Состояние Loading */}
          <Chart config={lineChartConfig} dataSources={mockDataSources} loading={true} />

          {/* Состояние Error */}
          <Chart
            config={lineChartConfig}
            dataSources={mockDataSources}
            error="Ошибка подключения к серверу источника данных [DataSource: 500]"
          />
        </div>
      </section>
    </div>
  );
};

export default ChartDemo;