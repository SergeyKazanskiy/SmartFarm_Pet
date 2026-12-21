"use client";

import { GANTT_WEEK_WIDTH_MAX, GANTT_WEEK_WIDTH_MIN, GANTT_WEEK_WIDTH_STEP } from "../types/constants";
import { useGanttData } from "./useGanttData";
import { useGanttState } from "./useGanttState";
import type { GanttActions, GanttPayload, GanttPaymentPatch, GanttReadinessPatch, GanttStage, GanttStageId } from "../types/types";

// Действия фичи: работают с data- и ui-сторами через setState.
// Сортировка этапов/циклов выполняется здесь — селекторы уже получают упорядоченное.

// Это вспомогательная функция, чтобы не писать Math.min/max в каждом месте.
const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

// Сортировка этапов по полю order. Не мутирует исходный массив.
const sortStages = (stages: GanttStage[]): GanttStage[] =>
  [...stages].sort((a, b) => a.order - b.order);

  // Эта функция используется при загрузке данных и при сбросе модели к исходному состоянию.
const hydratePayload = (payload: GanttPayload): void => {
  useGanttData.setState({
    meta: payload.meta,
    lifecycles: [...payload.lifecycles].sort((a, b) => a.order - b.order),
    stages: sortStages(payload.stages),
    tracks: payload.tracks,
    cells: payload.cells,
    seed: payload,
    loadStatus: "ready",
    loadError: null,
  });
  useGanttState.setState({
    selectedStageId: null,
    selectedTrackId: null,
    detailOpen: false,
  });
};

// Вспомогательная функция для патча конкретного этапа. Не мутирует исходный массив.
const patchStage = (stageId: GanttStageId, updater: (stage: GanttStage) => GanttStage): void => {
  useGanttData.setState((state) => ({
    stages: state.stages.map((stage) => (stage.id === stageId ? updater(stage) : stage)),
  }));
};

export const actions: GanttActions = {
  hydrate: hydratePayload,

	// Загрузка данных через fetcher. Если fetcher выбросит ошибку, она будет записана в loadError.
  async load(fetcher) {
    useGanttData.setState({ loadStatus: "loading", loadError: null });
    try {
      const payload = await fetcher();
      hydratePayload(payload);
    } catch (error) {
      useGanttData.setState({
        loadStatus: "error",
        loadError: error instanceof Error ? error.message : "Не удалось загрузить график",
      });
    }
  },

	// Выделение этапа/дорожки. Если передан null, то снимается выделение.
  selectStage(stageId) {
    useGanttState.setState({
      selectedStageId: stageId,
      selectedTrackId: null,
      detailOpen: stageId !== null,
    });
  },

	// Переключение выделения этапа: если уже выделен, снимаем, иначе выделяем.
  toggleStage(stageId) {
    const current = useGanttState.getState().selectedStageId;
    actions.selectStage(current === stageId ? null : stageId);
  },

	// Выделение дорожки/этапа. Если передан null, то снимается выделение.
  selectTrack(trackId) {
    useGanttState.setState({
      selectedTrackId: trackId,
      selectedStageId: null,
      detailOpen: trackId !== null,
    });
  },

	// Снятие выделения этапа/дорожки и закрытие панели деталей.
  clearSelection() {
    useGanttState.setState({
      selectedStageId: null,
      selectedTrackId: null,
      detailOpen: false,
    });
  },

	// Установка ширины недели в пикселях с ограничением по min/max.
  setWeekWidth(px) {
    useGanttState.setState({ weekWidth: clamp(px, GANTT_WEEK_WIDTH_MIN, GANTT_WEEK_WIDTH_MAX) });
  },

	// Увеличение ширины недели на шаг GANTT_WEEK_WIDTH_STEP.
  zoomIn() {
    actions.setWeekWidth(useGanttState.getState().weekWidth + GANTT_WEEK_WIDTH_STEP);
  },

	// Уменьшение ширины недели на шаг GANTT_WEEK_WIDTH_STEP.
  zoomOut() {
    actions.setWeekWidth(useGanttState.getState().weekWidth - GANTT_WEEK_WIDTH_STEP);
  },

	// Переключение видимости подготовительных этапов.
  togglePrep() {
    useGanttState.setState((state) => ({ showPrep: !state.showPrep }));
  },

	// Переключение видимости жизненного цикла: если скрыт, показываем, иначе скрываем.
  toggleLifecycle(lifecycleId) {
    useGanttState.setState((state) => {
      const hidden = state.hiddenLifecycleIds.includes(lifecycleId);
      return {
        hiddenLifecycleIds: hidden
          ? state.hiddenLifecycleIds.filter((id) => id !== lifecycleId)
          : [...state.hiddenLifecycleIds, lifecycleId],
      };
    });
  },

	// Показать все жизненные циклы, снимая фильтр скрытых.
  showAllLifecycles() {
    useGanttState.setState({ hiddenLifecycleIds: [] });
  },

	// Переключение режима отображения графика: "chart" или "list".
  setViewMode(mode) {
    useGanttState.setState({ viewMode: mode });
  },

  /** Готовность меняют акты и ERP, не личные отметки чек-листа. */
  updateStageReadiness(stageId, patch: GanttReadinessPatch) {
    patchStage(stageId, (stage) => ({
      ...stage,
      readiness: {
        ...stage.readiness,
        ...patch,
        percent:
          patch.percent === undefined
            ? stage.readiness.percent
            : clamp(patch.percent, 0, 100),
      },
    }));
  },

	// Патч платежа: обновляем статус, сумму, процент оплаты. Процент оплаты ограничен 0-100.
  setStagePayment(stageId, patch: GanttPaymentPatch) {
    patchStage(stageId, (stage) => {
      const nextPercent =
        patch.percentPaid ?? (patch.status === "paid" ? 100 : stage.payment.percentPaid);
      return {
        ...stage,
        payment: {
          ...stage.payment,
          ...patch,
          percentPaid: clamp(nextPercent, 0, 100),
        },
      };
    });
  },

	// Сброс модели к исходному состоянию, используя сохранённый seed. Если seed отсутствует, ничего не делаем.
  resetModel() {
    const seed = useGanttData.getState().seed;
    if (!seed) return;
    hydratePayload(structuredClone(seed));
  },
};