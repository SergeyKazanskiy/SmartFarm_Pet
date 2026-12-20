import React from "react";
import { Indicator } from "../widgets/Indicator";
import { IndicatorCondition } from "../widgets/Indicator";
import { TrendingUp, AlertTriangle, CheckCircle, Clock, Package, DollarSign, Activity, Truck, Zap } from "../components/icons";

// ==========================================
// ТЕСТОВЫЕ ДАННЫЕ И УСЛОВИЯ (Conditions)
// ==========================================

// Условия для оценки времени отклика (Чем меньше, тем лучше)
const latencyConditions: IndicatorCondition[] = [
  { field: "value", operator: "<=", value: 100, status: "success", label: "Отлично" },
  { field: "value", operator: "between", value: 101, value2: 300, status: "warning", label: "Норма" },
  { field: "value", operator: ">", value: 300, status: "danger", label: "Высокая задержка" },
];

// Условия для уровня запасов (Target Range + Status)
const stockConditions: IndicatorCondition[] = [
  { field: "value", operator: "<", value: 500, status: "danger", label: "Критический остаток" },
  { field: "value", operator: "between", value: 500, value2: 1500, status: "warning", label: "Требуется пополнение" },
  { field: "value", operator: ">=", value: 1500, status: "success", label: "Оптимальный уровень" },
];

export const IndicatorDemo = () => {
  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100 font-sans space-y-10">
      {/* Шапка */}
      <header className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-50">Панель Индикаторов KPI (Metrics & Indicators)</h1>
        <p className="text-sm text-slate-400 mt-1">
          Демонстрация различных режимов отображения, бизнес-условий, спарклайнов и подвалов компонента{" "}
          <code className="text-cyan-400">&lt;Indicator /&gt;</code>.
        </p>
      </header>

      {/* 1. СЕКЦИЯ: Карточные индикаторы (Layout: Card) с историей (Sparkline) */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
          <Activity className="h-5 w-5 text-cyan-400" /> 1. Карточки KPI со спарклайнами (Card Layout)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Общая выручка (Успешная цель, Спарклайн, Выручка) */}
          <Indicator
            title="Общая Выручка"
            subtitle="Текущий месяц"
            value={2450000}
            target={2000000}
            previousValue={1950000}
            format="currency"
            history={[1200, 1450, 1300, 1700, 1900, 2100, 2450]}
            icon={<DollarSign />}
            size="md"
          />

          {/* Количество заказов (Сравнение с предыдущим периодом) */}
          <Indicator
            title="Обработано Заказов"
            subtitle="По сравнению с прошлым месяцем"
            value={3840}
            previousValue={4100}
            comparison="previous"
            deltaMode="percentage"
            format="number"
            unit="шт."
            history={[4500, 4300, 4200, 4150, 4100, 3900, 3840]}
            icon={<Package />}
            size="md"
          />

          {/* Отмена заказов (Lower is better: Меньше — лучше) */}
          <Indicator
            title="Доля Отмен"
            subtitle="Отклонения от нормы"
            value={4.2}
            target={2.5}
            higherIsBetter={false} // Меньше — лучше!
            format="percent"
            history={[1.2, 1.5, 2.1, 2.8, 3.5, 4.0, 4.2]}
            icon={<AlertTriangle />}
            size="md"
          />

          {/* Отгружено товаров (Масса в тоннах, Статус success) */}
          <Indicator
            title="Объем Отгрузки"
            value={1420.5}
            target={1200}
            format="weight"
            status="success"
            history={[900, 1050, 1100, 1250, 1300, 1420.5]}
            icon={<Truck />}
            size="md"
          />
        </div>
      </section>

      {/* 2. СЕКЦИЯ: Динамические бизнес-условия (Conditions & Target Ranges) */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-400" /> 2. Динамические условия и диапазоны целей
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Условия по остаткам на складе (С условиями Conditions) */}
          <Indicator
            title="Остаток Сахара"
            subtitle="Склад №2 (Центр)"
            value={420}
            format="weight"
            conditions={stockConditions}
            icon={<Package />}
            size="md"
            caption="Требуется срочное формирование заявки на закупку."
          />

          {/* Время отклика сервера (Задержка API) */}
          <Indicator
            title="Latency API"
            subtitle="Среднее время ответа"
            value={85}
            format="number"
            suffix=" ms"
            conditions={latencyConditions}
            icon={<Clock />}
            size="md"
          />

          {/* Диапазон влажности (targetMin / targetMax) */}
          <Indicator
            title="Влажность на Складе"
            value={62}
            targetMin={40}
            targetMax={60}
            format="number"
            suffix="%"
            size="md"
            secondaryMetrics={[
              { label: "Температура", value: 19.5, format: (v) => `${v}°C` },
              { label: "Датчик #4", value: 1, direction: "up", format: () => "OK" },
            ]}
          />
        </div>
      </section>

      {/* 3. СЕКЦИЯ: Различные размеры карточек (Sizes: xs, sm, md, lg, xl) */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-200">3. Размеры (Sizes: xs $\rightarrow$ xl)</h2>
        <div className="flex flex-wrap items-end gap-4">
          <Indicator title="Размер XS" value={120} size="xs" status="info" />
          <Indicator title="Размер SM" value={450} size="sm" status="success" />
          <Indicator title="Размер MD" value={1280} size="md" status="warning" />
          <Indicator title="Размер LG" value={9400} size="lg" status="danger" />
          <Indicator title="Размер XL" value={54200} size="xl" status="success" />
        </div>
      </section>

      {/* 4. СЕКЦИЯ: Компактный режим (Layout: Compact) */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-200">4. Компактные карточки (Layout: Compact)</h2>
        <div className="flex flex-wrap gap-3">
          <Indicator
            layout="compact"
            title="Сервер 1"
            value={98.5}
            format="percent"
            status="success"
            icon={<CheckCircle />}
          />
          <Indicator
            layout="compact"
            title="Сервер 2"
            value={45.2}
            format="percent"
            status="warning"
            icon={<AlertTriangle />}
          />
          <Indicator
            layout="compact"
            title="Сервер 3"
            value={12.0}
            format="percent"
            status="danger"
            icon={<AlertTriangle />}
          />
          <Indicator
            layout="compact"
            title="База данных"
            value={120}
            previousValue={100}
            comparison="previous"
            status="info"
            icon={<Activity />}
          />
        </div>
      </section>

      {/* 5. СЕКЦИЯ: Встроенный текстовый режим (Layout: Inline) */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-200">5. Инлайн режим в тексте (Layout: Inline)</h2>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-300 leading-relaxed space-y-2">
          <p>
            В текущей смене общая производительность составляет{" "}
            <Indicator layout="inline" title="КПД" value={94.2} format="percent" status="success" />.
          </p>
          <p>
            Уровень брака находится на отметке{" "}
            <Indicator
              layout="inline"
              title="Брак"
              value={1.8}
              previousValue={1.2}
              comparison="previous"
              higherIsBetter={false}
              format="percent"
            />
            , что превышает норму.
          </p>
          <p>
            Текущие затраты электроэнергии:{" "}
            <Indicator
              layout="inline"
              value={340}
              unit="кВт/ч"
              format="number"
              status="info"
            />
            .
          </p>
        </div>
      </section>
    </div>
  );
};

export default IndicatorDemo;