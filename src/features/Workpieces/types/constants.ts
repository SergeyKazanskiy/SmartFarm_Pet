/* Константы таймингов, пропорций и размеров для фичи Workpieces */

export const EXIT_DURATION_MS = 2000; // Длительность анимации выхода (по умолчанию 2 сек)
export const CROSSFADE_DURATION_MS = 450; // Длительность кроссфейда opacity между слоями
export const ENTER_DELAY_MS = 120; // Задержка старта анимации появления нового слоя
export const ENTER_DURATION_MS = 1000; // Длительность анимации появления карточек («крыльев»)

export const GOLDEN_RATIO = 1.618; // Пропорция ширины к высоте ячейки 1-го уровня
export const GRID_COLUMNS = 3; // Количество колонок на 1-м уровне

export const CARD_WIDTH_RATIO = "clamp(220px, 24vw, 400px)"; // Ширина карточки относительно экрана
export const CARD_HEIGHT_RATIO = "clamp(165px, 18vw, 300px)"; // Высота карточки относительно экрана
export const HEAD_NOTE_MAX_WIDTH = "280px"; // Ширина блока текста над кнопкой
export const EMBLEM_MAX_HEIGHT_PX = 160; // Высота картинки без фона под кнопкой

export const WING_START_OFFSET_PX = 220; // Начальный горизонтальный сдвиг крыла к центру
export const WING_SCALE_START = 0.5; // Стартовый масштаб крыльев (50% -> 100%)
export const WING_CARD_GAP_CLASS = "gap-md"; // Вертикальный зазор между карточками в крыле

export const CATEGORY_GRADIENT_LIGHT =
  "radial-gradient(circle at center, color-mix(in oklch, var(--color-primary), black 20%) 0%, color-mix(in oklch, var(--color-primary), white 35%) 100%)"; // Градиент к центру для светлой темы

export const CATEGORY_GRADIENT_DARK =
  "radial-gradient(circle at center, color-mix(in oklch, var(--color-primary), white 30%) 0%, color-mix(in oklch, var(--color-primary), black 35%) 100%)"; // Градиент к центру для тёмной темы