// ============================================================================
// constants.ts — Константы фичи ProcessStage (стили статусов, размеры, попапы)
// ============================================================================

import type { ProcessStatus } from './models';

// --- Стили статусов --------------------------------------------------------

/** Класс цвета для точки в dots-навигации (используем text-indicator-* + bg-current). */
export const STATUS_DOT_CLASS: Record<ProcessStatus, string> = {
  pending: 'text-indicator-neutral',
  in_progress: 'text-indicator-info',
  completed: 'text-indicator-success',
  rework: 'text-indicator-warning',
  blocked: 'text-indicator-danger',
};

/** Класс для бейджа статуса (текст + рамка). */
// export const STATUS_BADGE_CLASS: Record<ProcessStatus, string> = {
//   pending: 'text-indicator-neutral border-current',
//   in_progress: 'text-indicator-info border-current',
//   completed: 'text-indicator-success border-current',
//   rework: 'text-indicator-warning border-current',
//   blocked: 'text-indicator-danger border-current',
// };

/** Класс для бейджа статуса: сплошной фон индикатора + контрастный текст. */
export const STATUS_BADGE_CLASS: Record<ProcessStatus, string> = {
    pending: 'bg-indicator-neutral text-background',
    in_progress: 'bg-indicator-info text-background',
    completed: 'bg-indicator-success text-background',
    rework: 'bg-indicator-warning text-background',
    blocked: 'bg-indicator-danger text-background',
  };

// --- Попапы в шапке задачи ------------------------------------------------

/** Пункт попапа в шапке задачи (иконка + локализованный label). */
export interface TaskPopupItem {
  key: string;      // ключ для обработчика клика
  labelKey: string; // ключ в locales: "taskHeader.params" и т.п.
  iconHint: string; // подсказка для выбора иконки в компоненте (Lucide-имя)
}

/** Список попапов в шапке задачи — все они в MVP открывают stub-модалку. */
export const TASK_POPUP_ITEMS: TaskPopupItem[] = [
  { key: 'params',       labelKey: 'taskHeader.params',       iconHint: 'Sliders' },
  { key: 'standards',    labelKey: 'taskHeader.standards',    iconHint: 'BookOpen' },
  { key: 'participants', labelKey: 'taskHeader.participants', iconHint: 'Users' },
  { key: 'materials',    labelKey: 'taskHeader.materials',    iconHint: 'Package' },
  { key: 'tools',        labelKey: 'taskHeader.tools',        iconHint: 'Wrench' },
  { key: 'dependencies', labelKey: 'taskHeader.dependencies', iconHint: 'GitBranch' },
];

// --- Размеры и раскладка --------------------------------------------------

/** Лейаут-константы (px). */
export const LAYOUT = {
  phoneCardWidth: 340,      // базовая ширина карточки-телефона
  phoneCardMaxWidth: 360,   // максимальная ширина
  infographicAspect: '320/130', // соотношение инфографики
  dotsPanelWidth: 24,       // ширина панели dots
  processHeaderHeight: 96,  // высота шапки процесса (для sticky)
} as const;