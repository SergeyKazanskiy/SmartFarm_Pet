// Константы фичи «DesignWorkspace»: сечения, палитра, сетка, размеры, роли, статусы.
// Все «магические числа» — здесь, а не в компонентах.

import type { RoleKey, StatusKey, TraySectionDef } from "./feature";

// ─── Мир / viewBox ───

export const WORLD_DEFAULT_W = 50;       // ширина мира по умолчанию (м)
export const WORLD_DEFAULT_H = 40;       // высота мира по умолчанию (м)
export const WORLD_MIN_SIZE_M = 10;      // минимальный размер мира при auto-fit (м)
export const WORLD_FIT_PADDING = 0.1;    // отступ при auto-fit (доля)

// ─── Сетка ───

/** Шаги сетки в сантиметрах (первый — минимальный; используется для «—»). */
export const GRID_STEPS_CM = [10, 25, 50, 100] as const; // 10 → 0.1 м, ..., 100 → 1 м
/** Те же шаги в метрах (мировые единицы). */
export const GRID_STEPS_M = GRID_STEPS_CM.map((cm) => cm / 100) as readonly number[];
/** Минимальный шаг (м) — для случая «—» (сетка выключена). */
export const MIN_GRID_STEP_M = GRID_STEPS_M[0]; // 0.1 м

// ─── Джойстик ───

export const JOYSTICK_REPEAT_DELAY_MS = 400;    // задержка до старта авто-повтора (мс)
export const JOYSTICK_REPEAT_INTERVAL_MS = 80;  // интервал авто-повтора (мс)

// ─── Визуал точек / букв / линий (экранные px, инверсный масштаб) ───

export const POINT_SIZE_PX = 2;           // сторона квадратной точки (px, не масштабируется)
export const LABEL_FONT_SIZE_PX = 12;     // размер шрифта буквы (px)
export const LABEL_PADDING_PX = 4;        // внутренний отступ прямоугольника буквы (px)
export const LABEL_HANDLE_SIZE_PX = 6;    // диаметр ручки буквы при hover (px)
export const TRACE_STROKE_PX = 2;         // толщина линии трассы (px, не масштабируется)
export const TRACE_SELECTED_GLOW_PX = 6;  // радиус свечения выбранной трассы (px)

// ─── Палитра трасс (6 цветов — соответствует --color-chart-1..6) ───

/** CSS-переменные цветов (для stroke/fill в SVG). */
export const TRACE_COLOR_VARS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
] as const;

/** Tailwind-классы цветов (для квадратиков палитры в панели). */
export const TRACE_COLOR_BG_CLASSES = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-chart-6",
] as const;

// ─── Сечения лотков ───

/** Стандартные сечения лотка (марка → ширина/высота в мм). */
export const TRAY_SECTIONS: TraySectionDef[] = [
  { key: "s50x50", label: "50×50", width: 50, height: 50 },
  { key: "s100x50", label: "100×50", width: 100, height: 50 },
  { key: "s100x100", label: "100×100", width: 100, height: 100 },
  { key: "s150x50", label: "150×50", width: 150, height: 50 },
  { key: "s200x100", label: "200×100", width: 200, height: 100 },
];

/** Сечение по умолчанию (первое). */
export const DEFAULT_SECTION_KEY = TRAY_SECTIONS[0].key;

// ─── Буквы-метки трасс ───

/** Доступные буквы-метки начала/конца трассы. */
export const TRACE_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

// ─── Роли ───

/** Определение роли (справочник фичи). */
export interface RoleDef {
  key: RoleKey;  // ключ роли
  color: string; // CSS-переменная цвета человечка
}

/** Глобальный справочник ролей. */
export const ROLE_DEFS: RoleDef[] = [
  { key: "traces", color: "var(--color-chart-4)" },
  { key: "lighting", color: "var(--color-chart-3)" },
  { key: "signaling", color: "var(--color-chart-1)" },
];

/** Цвет человечка по умолчанию (если roleKey не найден). */
export const DEFAULT_ROLE_COLOR = "var(--color-muted-foreground)";

// ─── Статусы ───

/** Фиксированный список статусов задачи (порядок — в списке Select). */
export const STATUS_DEFS: StatusKey[] = [
  "not_started",
  "in_progress",
  "on_review",
  "done",
  "blocked",
  "paused",
];

// ─── Дефолты при добавлении трассы (пустые placeholders) ───

export const NEW_TRACE_DEFAULTS = {
    colorIndex: 0,                       // первый цвет палитры
    startLetter: "",                     // пустая метка — заполнит пользователь
    endLetter: "",                       // пустая метка — заполнит пользователь
    sectionKey: DEFAULT_SECTION_KEY,     // первое сечение
    labelOffsetM: 0.4,                   // смещение буквы от точки по умолчанию (м)
  } as const;

// ─── Размеры зон (desktop) ───

export const LEFT_COLUMN_WIDTH_PX = 320; // ширина левой колонки (роли + телефон)
export const ROLES_STRIP_HEIGHT_PX = 120; // высота зоны ролей
export const PHONE_EDIT_PANEL_ANIM_MS = 300; // длительность выезда панели «Редактировать»
export const WORLD_MAX_VIEW_W = 200; // Макс. ширина viewBox (макс. zoom out), м
