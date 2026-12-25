"use client";

// Действия фичи «DesignWorkspace»: обработчики событий от компонентов.
// Координируют UI-состояние (useDesignerState) и данные (useDesignerData).

import type { DesignAsset, RoleKey, StatusKey } from "../../types";
import { useDesignerData } from "../useDesignerData";
import { useDesignerState } from "../useDesignerState";
import {
  findDuplicateTraceIds,
  resolveSnapStep,
  snapPoint,
} from "../../utils";

// ─── Роли ───

/** Выбрать роль (клик в верхней зоне). */
export const handleSelectRole = (roleId: string) => {
  useDesignerState.getState().selectRole(roleId);
  useDesignerState.getState().closeEditPanel();
};

/** Добавить роль с указанным roleKey (из Select плейсхолдера). */
export const handleAddRole = (roleKey: RoleKey) => {
  const id = useDesignerData.getState().role_add(roleKey);
  if (id) useDesignerState.getState().selectRole(id);
  useDesignerState.getState().closeRoleMenu();
};

/** Удалить роль (из меню роли). */
export const handleRemoveRole = (roleId: string) => {
  useDesignerData.getState().role_remove(roleId);
  if (useDesignerState.getState().selectedRoleId === roleId) {
    useDesignerState.setState({ selectedRoleId: undefined, selectedTraceId: undefined });
    useDesignerState.getState().closeEditPanel();
  }
  useDesignerState.getState().closeRoleMenu();
};

/** Сменить тип роли (из меню «Назначить» — заглушка на будущее). */
export const handleSetRoleKey = (roleId: string, roleKey: RoleKey) => {
  useDesignerData.getState().role_setKey(roleId, roleKey);
  useDesignerState.getState().closeRoleMenu();
};

/** Переместить роль влево/вправо. */
export const handleMoveRole = (roleId: string, direction: -1 | 1) => {
  useDesignerData.getState().role_move(roleId, direction);
  useDesignerState.getState().closeRoleMenu();
};

/** Переключить чекбокс «работа по роли выполнена» (синхронизирован со статусом). */
export const handleToggleRoleDone = (roleId: string) => {
  useDesignerData.getState().role_toggleDone(roleId);
};

// ─── Задача ───

/** Сменить статус задачи. */
export const handleSetStatus = (roleId: string, statusKey: StatusKey) => {
  useDesignerData.getState().task_setStatus(roleId, statusKey);
};

/** Раскрыть/свернуть описание задачи. */
export const handleToggleDescription = (roleId: string) => {
  useDesignerState.getState().toggleDescription(roleId);
};

/**
 * «Сохранить» задачу. Проверяет дубликаты трасс (пары букв); при ошибке — false.
 * При успехе — сохраняет локально (стор) и вызывает onSave (если передан).
 */
export const handleSave = (
  roleId: string,
  onSave?: (asset: DesignAsset) => void,
): boolean => {
  const data = useDesignerData.getState();
  const role = data.asset?.roles.find((r) => r.id === roleId);
  if (!role) return false;

  // Валидация: пары букв трасс не должны повторяться (A,B) == (B,A)
  if (role.task.data.kind === "traces") {
    const dup = findDuplicateTraceIds(role.task.data.traces);
    if (dup.size > 0) return false;
  }

  data.task_save(roleId);
  if (data.asset && onSave) onSave(data.asset);
  return true;
};

// ─── Трассы ───

/** Выбрать трассу (из списка или с плана). undefined — снять выбор. */
export const handleSelectTrace = (traceId?: string) => {
  useDesignerState.getState().selectTrace(traceId);
};

/** Добавить трассу в центр мира и сразу выбрать её. */
export const handleAddTrace = (roleId: string, centerX: number, centerY: number) => {
  const id = useDesignerData.getState().trace_add(roleId, centerX, centerY);
  if (id) useDesignerState.getState().selectTrace(id);
};

/** Удалить трассу (крестик при hover строки). */
export const handleRemoveTrace = (roleId: string, traceId: string) => {
  useDesignerData.getState().trace_remove(roleId, traceId);
  const state = useDesignerState.getState();
  if (state.selectedTraceId === traceId) {
    useDesignerState.setState({ selectedTraceId: undefined });
    state.closeEditPanel();
  }
};

/** Сменить цвет выбранной трассы (палитра). */
// export const handleSetTraceColor = (colorIndex: number) => {
//   const { selectedRoleId, selectedTraceId } = useDesignerState.getState();
//   if (!selectedRoleId || !selectedTraceId) return;
//   useDesignerData.getState().trace_update(selectedRoleId, selectedTraceId, { colorIndex });
// };

export const handleSetTraceColor = (
    roleId: string,
    traceId: string,
    colorIndex: number,
  ) => {
    useDesignerData.getState().trace_update(roleId, traceId, { colorIndex });
  };

/** Сменить сечение выбранной трассы. */
// export const handleSetTraceSection = (sectionKey: string) => {
//   const { selectedRoleId, selectedTraceId } = useDesignerState.getState();
//   if (!selectedRoleId || !selectedTraceId) return;
//   useDesignerData.getState().trace_update(selectedRoleId, selectedTraceId, { sectionKey });
// };

export const handleSetTraceSection = (
    roleId: string,
    traceId: string,
    sectionKey: string,
  ) => {
    useDesignerData.getState().trace_update(roleId, traceId, { sectionKey });
  };

/** Сменить букву-метку выбранной трассы. */
// export const handleSetTraceLetter = (which: "start" | "end", letter: string) => {
//   const { selectedRoleId, selectedTraceId } = useDesignerState.getState();
//   if (!selectedRoleId || !selectedTraceId) return;
//   const patch = which === "start" ? { startLetter: letter } : { endLetter: letter };
//   useDesignerData.getState().trace_update(selectedRoleId, selectedTraceId, patch);
// };

export const handleSetTraceLetter = (
    roleId: string,
    traceId: string,
    which: "start" | "end",
    letter: string,
  ) => {
    const patch = which === "start" ? { startLetter: letter } : { endLetter: letter };
    useDesignerData.getState().trace_update(roleId, traceId, patch);
  };
  
// ─── Джойстик ───

/**
 * Сдвиг выбранной точки (start/end) выбранной трассы на шаг сетки.
 * dx, dy ∈ {-1, 0, 1}; шаг = gridStepCm (или минимум при «—»).
 */
export const handleJoystickMove = (dx: -1 | 0 | 1, dy: -1 | 0 | 1) => {
  const { selectedRoleId, selectedTraceId, selectedPoint, gridStepCm } =
    useDesignerState.getState();
  if (!selectedRoleId || !selectedTraceId) return;

  const data = useDesignerData.getState();
  const role = data.asset?.roles.find((r) => r.id === selectedRoleId);
  if (!role || role.task.data.kind !== "traces") return;
  const trace = role.task.data.traces.find((t) => t.id === selectedTraceId);
  if (!trace) return;

  const step = resolveSnapStep(gridStepCm);
  const curX = selectedPoint === "start" ? trace.startX : trace.endX;
  const curY = selectedPoint === "start" ? trace.startY : trace.endY;

  data.trace_setPoint(
    selectedRoleId,
    selectedTraceId,
    selectedPoint,
    curX + dx * step,
    curY + dy * step,
  );
};

// ─── Drag на плане ───

/** Перетаскивание точки трассы мышью (снап к сетке). */
export const handleDragPointTo = (
  roleId: string,
  traceId: string,
  which: "start" | "end",
  worldX: number,
  worldY: number,
) => {
  const { gridStepCm } = useDesignerState.getState();
  const step = resolveSnapStep(gridStepCm);
  const { x, y } = snapPoint(worldX, worldY, step);
  useDesignerData.getState().trace_setPoint(roleId, traceId, which, x, y);
};

/** Перетаскивание буквы-метки (смещение от точки; без снапа). */
export const handleDragLabelTo = (
  roleId: string,
  traceId: string,
  which: "start" | "end",
  worldX: number,
  worldY: number,
) => {
  const data = useDesignerData.getState();
  const role = data.asset?.roles.find((r) => r.id === roleId);
  if (!role || role.task.data.kind !== "traces") return;
  const trace = role.task.data.traces.find((t) => t.id === traceId);
  if (!trace) return;

  const anchorX = which === "start" ? trace.startX : trace.endX;
  const anchorY = which === "start" ? trace.startY : trace.endY;
  data.trace_moveLabel(roleId, traceId, which, worldX - anchorX, worldY - anchorY);
};

// ─── UI-контролы ───

/** Открыть/закрыть панель «Редактировать». */
export const handleToggleEditPanel = () => {
  useDesignerState.getState().toggleEditPanel();
};

/** Выбрать файл для Viewer. */
export const handleSelectFile = (fileId: string) => {
  useDesignerState.getState().selectFile(fileId);
};

/** Установить шаг сетки (см; null — «—»). */
export const handleSetGridStep = (cm: number | null) => {
  useDesignerState.getState().setGridStep(cm);
};

/** Открыть меню роли по якорю (координаты rect кнопки). */
export const handleOpenRoleMenu = (
    roleId: string,
    anchor: { x: number; y: number },
  ) => {
    useDesignerState.getState().openRoleMenu(roleId, anchor);
  };