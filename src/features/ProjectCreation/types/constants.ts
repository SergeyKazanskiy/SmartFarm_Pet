import type { DocConfigItem, OperationConfigItem, RoleConfigItem, SlideTransitionConfig, StageConfigItem } from "./models";

/** Длительность анимации выхода/zoom (мс). */
export const ZOOM_EXIT_DURATION_MS = 420; // Длительность приближения уровня 1 -> 2

/** Длительность возврата на уровень 1 (мс). */
export const ZOOM_RETURN_DURATION_MS = 300; // Длительность обратного перехода

/** Длительность перехода между слайдами по умолчанию (мс). */
export const DEFAULT_SLIDE_DURATION_MS = 360; // Базовая длительность слайдов

/** Интервал автоплея по умолчанию (мс). */
export const DEFAULT_AUTOPLAY_INTERVAL_MS = 4500; // Пауза между авто-слайдами

/** Конфиг перехода уровня 2 по умолчанию. */
export const DEFAULT_TRANSITION_CONFIG: SlideTransitionConfig = {
  kind: "slide", // Переход сдвигом по умолчанию
  durationMs: DEFAULT_SLIDE_DURATION_MS, // Стандартная длительность
  easing: "var(--ease-out-expo)", // Токен плавности из theme.css
};

/** Роли верхнего блока (переход на уровень 2). */
export const ROLE_ITEMS: RoleConfigItem[] = [
  { id: "director", titleKey: "roles.director", noteKey: "roles.directorNote", fallbackTitle: "Директор", fallbackNote: "Принимает заказы" }, // Роль директора
  { id: "manager", titleKey: "roles.manager", noteKey: "roles.managerNote", fallbackTitle: "Руководитель", fallbackNote: "Распределяет задачи" }, // Роль руководителя
  { id: "executor", titleKey: "roles.executor", noteKey: "roles.executorNote", fallbackTitle: "Исполнитель", fallbackNote: "Выполняет работу" }, // Роль исполнителя
];

/** Конфиг куратора (переход на уровень 2). */
export const CURATOR_ITEM: RoleConfigItem = {
  id: "curator", // Идентификатор куратора
  titleKey: "roles.curator", // Ключ названия
  noteKey: "roles.curatorNote", // Ключ пояснения
  fallbackTitle: "Куратор", // Резервное название
  fallbackNote: "Следит за ходом строительства", // Резервное пояснение
};

/** Пять этапов жизненного цикла 01–05. */
export const STAGE_ITEMS: StageConfigItem[] = [
  { id: "design", code: "01", labelKey: "stages.design", fallbackLabel: "Проектирование" }, // Этап 01
  { id: "production", code: "02", labelKey: "stages.production", fallbackLabel: "Производство" }, // Этап 02
  { id: "logistics", code: "03", labelKey: "stages.logistics", fallbackLabel: "Логистика" }, // Этап 03
  { id: "assembly", code: "04", labelKey: "stages.assembly", fallbackLabel: "Монтаж" }, // Этап 04
  { id: "launch", code: "05", labelKey: "stages.launch", fallbackLabel: "Запуск" }, // Этап 05
];

/** Документы, генерируемые в процессе. */
export const DOC_ITEMS: DocConfigItem[] = [
  { id: "schemes", labelKey: "docs.schemes", fallbackLabel: "Схемы" }, // Схемы
  { id: "tables", labelKey: "docs.tables", fallbackLabel: "Таблицы" }, // Таблицы
  { id: "drawings", labelKey: "docs.drawings", fallbackLabel: "Чертежи" }, // Чертежи
  { id: "dashboards", labelKey: "docs.dashboards", fallbackLabel: "Дашборды" }, // Дашборды
  { id: "reports", labelKey: "docs.reports", fallbackLabel: "Отчёты" }, // Отчёты
];

/** Действия блока эксплуатации. */
export const OPERATION_ITEMS: OperationConfigItem[] = [
  { id: "monitoring", labelKey: "ops.monitoring", fallbackLabel: "Мониторинг и управление" }, // Мониторинг
  { id: "archive", labelKey: "ops.archive", fallbackLabel: "Архив событий" }, // Архив
  { id: "statistics", labelKey: "ops.statistics", fallbackLabel: "Статистика и рекомендации" }, // Статистика
];