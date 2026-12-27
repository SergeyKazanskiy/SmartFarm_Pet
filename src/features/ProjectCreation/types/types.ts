/** Уровень сценария: 1 — сцена спрайтов, 2 — слайд-сцена процесса. */
export type ProjectCreationLevel = 1 | 2;

/** Фаза машины состояний перехода. */
export type TransitionPhase = "idle" | "exiting" | "entering";

/** Направление навигации между уровнями и слайдами. */
export type NavDirection = "forward" | "backward";

/** Тип анимации перехода между шагами уровня 2. */
export type SlideTransitionKind = "fade" | "slide" | "zoom";

/** Идентификатор роли, открывающей уровень 2. */
export type RoleId = "director" | "manager" | "executor" | "curator";

/** Идентификатор узла блока создания проекта. */
export type CreationNodeId = "client" | "solutions" | "knowledge" | "project";

/** Идентификатор этапа жизненного цикла 01–05. */
export type StageId = "design" | "production" | "logistics" | "assembly" | "launch";

/** Идентификатор документа. */
export type DocId = "schemes" | "tables" | "drawings" | "dashboards" | "reports";

/** Идентификатор действия эксплуатации. */
export type OperationId = "monitoring" | "archive" | "statistics";

/** Все действия, открывающие заглушку модального окна на уровне 1. */
export type SpriteModalActionId = CreationNodeId | StageId | DocId | OperationId;

/** Координаты элемента клика для расчёта transform-origin. */
export interface OriginRect {
  left: number; // Смещение слева в px
  top: number; // Смещение сверху в px
  width: number; // Ширина элемента в px
  height: number; // Высота элемента в px
}