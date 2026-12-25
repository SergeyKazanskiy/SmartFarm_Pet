// Типы фичи «DesignWorkspace»: модель объекта проектирования, роли-задачи,
// трассы, слои плана. Ключи — английские (сервер), локализация — на клиенте.

/** Режим работы фичи. */
export type WorkspaceMode = "edit" | "work" | "view"; // edit — инженер описывает методику; work — проектировщик; view — клиент

/** Ключ роли из глобального справочника фичи. */
export type RoleKey = "traces" | "lighting" | "signaling"; // тип задачи роли

/** Ключ статуса задачи из фиксированного списка. */
export type StatusKey =
  | "not_started" // Не начата
  | "in_progress" // В работе
  | "on_review"   // На проверке
  | "done"        // Готово
  | "blocked"     // Заблокирована
  | "paused";     // Приостановлена

// ─── Объект с сервера ───

/** DXF-файл (план) для Viewer. */
export interface DesignFile {
  id: string;    // "file-1"
  path: string;  // "cabinet-1/layout.dxf" — отображается в label
  label?: string; // "План шкафа" (опционально; иначе — path)
}

/** Объект проектирования (например, «Шкаф 1»). */
export interface DesignAsset {
  id: string;         // "cabinet-1"
  name: string;       // "Шкаф 1" (локализованное имя объекта)
  kind: string;       // "electrical-cabinet"
  files: DesignFile[]; // доступные файлы плана
  roles: RoleTask[];   // роли-задачи объекта (порядок = в списке)
  layers: PlanLayer[]; // слои плана (фон + активный слой задачи)
}

/** Роль-задача: связка «тип роли + задача + флаг выполнения». */
export interface RoleTask {
  id: string;     // "role-1"
  roleKey: RoleKey; // "traces" — ключ из ROLE_DEFS
  done: boolean;  // «работа по роли выполнена» (дублирует statusKey="done")
  task: DesignTask; // задача этой роли
}

/** Задача роли (метаданные + данные конкретного типа). */
export interface DesignTask {
  id: string;         // "task-1"
  title: string;      // "Разводка трасс" (из данных задачи)
  description: string; // описание (раскрывается ChevronDown)
  statusKey: StatusKey; // статус задачи (фикс. список)
  data: TaskData;     // полезная нагрузка по типу задачи
}

/** Данные задачи: discriminated union по kind. */
export type TaskData = TraceTaskData | EmptyTaskData;

/** Задача типа «Трассы». */
export interface TraceTaskData {
  kind: "traces"; // тип задачи
  traces: Trace[]; // список трасс
}

/** Пустая задача (роль без реализованного контента). */
export interface EmptyTaskData {
  kind: "empty"; // тип-заглушка
}

// ─── Трасса ───

/** Трасса: две точки (буква + координаты), сечение лотка, цвет, флаг. */
export interface Trace {
  id: string;              // "trace-1"
  colorIndex: number;      // 0..5 — индекс в палитре TRACE_COLORS
  startLetter: string;     // "A" — буква-метка начала
  endLetter: string;       // "B" — буква-метка конца
  startX: number;          // координата X начала (м, мир)
  startY: number;          // координата Y начала (м, мир)
  endX: number;            // координата X конца (м, мир)
  endY: number;            // координата Y конца (м, мир)
  startLabelOffsetX: number; // смещение буквы начала от точки (м, мир)
  startLabelOffsetY: number; // смещение буквы начала от точки (м, мир)
  endLabelOffsetX: number;   // смещение буквы конца от точки (м, мир)
  endLabelOffsetY: number;   // смещение буквы конца от точки (м, мир)
  sectionKey: string;      // "s100x50" — ключ из TRAY_SECTIONS
  done: boolean;           // флаг выполнения (в DesignWorkspace не редактируется)
}

// ─── Слой плана ───

/** Слой плана: группа элементов, привязанная к задаче. */
export interface PlanLayer {
  id: string;          // "layer-cabinets"
  taskId: string;      // к какой задаче относится слой
  frozen: boolean;     // заморожен (не интерактивен, приглушён)
  visible: boolean;    // видим
  elements: PlanElement[]; // элементы слоя
}

/** Элемент плана: прямоугольник (шкаф/щит) или линия (трасса). */
export type PlanElement =
  | {
      kind: "rect"; // прямоугольник (шкаф, щитовая)
      id: string;   // "el-1"
      x: number;    // X левого верхнего угла (м)
      y: number;    // Y левого верхнего угла (м)
      w: number;    // ширина (м)
      h: number;    // высота (м)
      label?: string; // подпись ("Шкаф 1")
    }
  | {
      kind: "line"; // линия (трасса на фоне)
      id: string;   // "el-2"
      x1: number;   // X начала (м)
      y1: number;   // Y начала (м)
      x2: number;   // X конца (м)
      y2: number;   // Y конца (м)
      color?: string; // цвет (CSS-переменная; опционально)
    };

    // ─── Сечения лотков ───

   /** Определение стандартного сечения лотка. */
   export interface TraySectionDef {
    key: string;    // "s100x50" — ключ сечения
    label: string;  // "100×50" — подпись
    width: number;  // ширина (мм)
    height: number; // высота (мм)
  }

// ─── Пропсы фичи ───

/** Публичные пропсы фичи DesignWorkspace. */
export interface DesignWorkspaceProps {
  mode: WorkspaceMode; // Режим фичи (обязателен — приходит со страницы)
  asset?: DesignAsset; // Внешний объект (опционально; иначе грузим мок)
  className?: string;  // Доп. классы контейнера
  onSave?: (asset: DesignAsset) => void; // Колбэк сохранения (пока локально)
}