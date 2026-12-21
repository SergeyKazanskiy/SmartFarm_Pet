// Регистрация дефолтных форматтеров и виджетов ячеек.
// Выполняется при импорте модуля (side-effect) — см. импорт в index.tsx.
// Цвета статусов — через семантические токены --color-indicator-*.

import { registerFormatter, registerWidget } from "./table-renderers";
import { ProgressWidget, StatusWidget, WidgetStatus } from "../types";

// Статус → пара классов для бейджа
const STATUS_CLASSES: Record<WidgetStatus, string> = {
  success: "bg-indicator-success/10 text-indicator-success border border-indicator-success/20",
  warning: "bg-indicator-warning/10 text-indicator-warning border border-indicator-warning/20",
  danger:  "bg-indicator-danger/10  text-indicator-danger  border border-indicator-danger/20",
  info:    "bg-indicator-info/10    text-indicator-info    border border-indicator-info/20",
  neutral: "bg-secondary text-muted-foreground border border-border",
};

// ─── Форматтеры ───

registerFormatter("text", (v) => String(v ?? ""));

registerFormatter("number", (v) =>
  Number(v).toLocaleString("ru-RU"),
);

registerFormatter("currency", (v) =>
  Number(v).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
);

registerFormatter("percent", (v) => `${Number(v)}%`);

registerFormatter("date", (v) =>
  new Date(String(v)).toLocaleDateString("ru-RU"),
);

registerFormatter("datetime", (v) =>
  new Date(String(v)).toLocaleString("ru-RU"),
);

// Boolean — символы (✓ / ✗), чтобы не зависеть от локали
registerFormatter("boolean", (v) => (v ? "✓" : "✗"));

// ─── Виджеты ячеек ───

registerWidget("badge", (value) => (
  <span className="inline-flex rounded-sm bg-secondary px-2 py-1 text-xs text-foreground">
    {String(value)}
  </span>
));

registerWidget("status", (value, widget) => {
  const w = widget as StatusWidget;
  const status = w.statusMap?.[String(value)] ?? "neutral";
  return (
    <span
      className={`inline-flex rounded-sm px-2 py-1 text-xs font-[var(--font-weight-medium)] ${STATUS_CLASSES[status]}`}
    >
      {String(value)}
    </span>
  );
});

registerWidget("progress", (value, widget) => {
  const w = widget as ProgressWidget;
  const max = w.max ?? 100;
  const percent = Math.max(0, Math.min(100, (Number(value) / max) * 100));

  return (
    <div className="flex items-center gap-2">
      {/* Дорожка прогресса */}
      <div className="h-2 flex-1 rounded-sm bg-secondary">
        {/* Заполнение */}
        <div className="h-2 rounded-sm bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-xs tabular-nums">{Math.round(percent)}%</span>
    </div>
  );
});