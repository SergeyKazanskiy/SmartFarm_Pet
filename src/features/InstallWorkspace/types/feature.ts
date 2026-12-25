// Типы фичи «InstallWorkspace»: зеркальная фича для монтажника/клиента.
// Только режимы work (монтажник) и view (клиент). Трассы read-only.

export type WorkspaceMode = "work" | "view"; // Только работа и просмотр

export type RoleKey = "traces" | "lighting" | "signaling";

export type StatusKey =
  | "not_started"
  | "in_progress"
  | "on_review"
  | "done"
  | "blocked"
  | "paused";

export interface DesignFile {
  id: string;    // "file-1"
  path: string;  // "cabinet-1/layout.dxf"
  label?: string;
}

export interface DesignAsset {
  id: string;
  name: string;
  kind: string;
  files: DesignFile[];
  roles: RoleTask[];
  layers: PlanLayer[];
}

export interface RoleTask {
  id: string;
  roleKey: RoleKey;
  task: DesignTask; // done роли = task.statusKey === "done"
}

export interface DesignTask {
  id: string;
  title: string;
  description: string;
  statusKey: StatusKey;
  data: TaskData;
}

export type TaskData = TraceTaskData | EmptyTaskData;

export interface TraceTaskData {
  kind: "traces";
  traces: Trace[];
}

export interface EmptyTaskData {
  kind: "empty";
}

export interface Trace {
  id: string;
  colorIndex: number;
  startLetter: string;
  endLetter: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startLabelOffsetX: number;
  startLabelOffsetY: number;
  endLabelOffsetX: number;
  endLabelOffsetY: number;
  sectionKey: string;
  done: boolean; // Флаг выполнения (чекбокс монтажника)
}

export interface PlanLayer {
  id: string;
  taskId: string;
  frozen: boolean;
  visible: boolean;
  elements: PlanElement[];
}

export type PlanElement =
  | { kind: "rect"; id: string; x: number; y: number; w: number; h: number; label?: string }
  | { kind: "line"; id: string; x1: number; y1: number; x2: number; y2: number; color?: string };

export interface TraySectionDef {
  key: string;
  label: string;
  width: number;
  height: number;
}

export interface InstallWorkspaceProps {
  mode: WorkspaceMode;
  asset?: DesignAsset;
  className?: string;
}