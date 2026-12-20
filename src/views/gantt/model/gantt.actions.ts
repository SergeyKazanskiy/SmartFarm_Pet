'use client';

import {
  GANTT_WEEK_WIDTH_MAX,
  GANTT_WEEK_WIDTH_MIN,
  GANTT_WEEK_WIDTH_STEP,
} from './gantt.constants';
import { useGanttStore } from './gantt.store';
import type {
  GanttActions,
  GanttPayload,
  GanttPaymentPatch,
  GanttReadinessPatch,
  GanttStage,
  GanttStageId,
} from './gantt.types';

// Утилита для ограничения числа в диапазоне [min, max].
const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

// Сортировка этапов по полю order, чтобы гарантировать правильный порядок отображения.
const sortStages = (stages: GanttStage[]): GanttStage[] =>
  [...stages].sort((a, b) => a.order - b.order);

// Данные приходят из JSON через ganttActions.hydrate / load, и именно здесь они сортируются и фильтруются.
const hydratePayload = (payload: GanttPayload): void => {
  useGanttStore.setState({
    gantt_meta: payload.meta,
    gantt_lifecycles: [...payload.lifecycles].sort((a, b) => a.order - b.order),
    gantt_stages: sortStages(payload.stages),
    gantt_tracks: payload.tracks,
    gantt_cells: payload.cells,
    gantt_seed: payload,
    gantt_loadStatus: 'ready',
    gantt_loadError: null,
    gantt_selectedStageId: null,
    gantt_selectedTrackId: null,
    gantt_detailOpen: false,
  });
};

// Утилита для изменения конкретного этапа в массиве gantt_stages, не мутируя исходный массив.
const patchStage = (stageId: GanttStageId, updater: (stage: GanttStage) => GanttStage): void => {
  useGanttStore.setState((state) => ({
    gantt_stages: state.gantt_stages.map((stage) => (stage.id === stageId ? updater(stage) : stage)),
  }));
};

// Экспортируем объект с действиями для работы с графиком Ганта: загрузка данных, выбор этапов и треков, масштабирование, фильтрация и обновление готовности/оплаты этапов.
export const ganttActions: GanttActions = {
  hydrate: hydratePayload,

  async load(fetcher) {
    useGanttStore.setState({ gantt_loadStatus: 'loading', gantt_loadError: null });
    try {
      const payload = await fetcher();
      hydratePayload(payload);
    } catch (error) {
      useGanttStore.setState({
        gantt_loadStatus: 'error',
        gantt_loadError: error instanceof Error ? error.message : 'Не удалось загрузить график',
      });
    }
  },

  selectStage(stageId) {
    useGanttStore.setState({
      gantt_selectedStageId: stageId,
      gantt_selectedTrackId: null,
      gantt_detailOpen: stageId !== null,
    });
  },

  toggleStage(stageId) {
    const current = useGanttStore.getState().gantt_selectedStageId;
    ganttActions.selectStage(current === stageId ? null : stageId);
  },

  selectTrack(trackId) {
    useGanttStore.setState({
      gantt_selectedTrackId: trackId,
      gantt_selectedStageId: null,
      gantt_detailOpen: trackId !== null,
    });
  },

  clearSelection() {
    useGanttStore.setState({
      gantt_selectedStageId: null,
      gantt_selectedTrackId: null,
      gantt_detailOpen: false,
    });
  },

  setWeekWidth(px) {
    useGanttStore.setState({ gantt_weekWidth: clamp(px, GANTT_WEEK_WIDTH_MIN, GANTT_WEEK_WIDTH_MAX) });
  },

  zoomIn() {
    ganttActions.setWeekWidth(useGanttStore.getState().gantt_weekWidth + GANTT_WEEK_WIDTH_STEP);
  },

  zoomOut() {
    ganttActions.setWeekWidth(useGanttStore.getState().gantt_weekWidth - GANTT_WEEK_WIDTH_STEP);
  },

  togglePrep() {
    useGanttStore.setState((state) => ({ gantt_showPrep: !state.gantt_showPrep }));
  },

  toggleLifecycle(lifecycleId) {
    useGanttStore.setState((state) => {
      const hidden = state.gantt_hiddenLifecycleIds.includes(lifecycleId);
      return {
        gantt_hiddenLifecycleIds: hidden
          ? state.gantt_hiddenLifecycleIds.filter((id) => id !== lifecycleId)
          : [...state.gantt_hiddenLifecycleIds, lifecycleId],
      };
    });
  },

  showAllLifecycles() {
    useGanttStore.setState({ gantt_hiddenLifecycleIds: [] });
  },

  setViewMode(mode) {
    useGanttStore.setState({ gantt_viewMode: mode });
  },

  /** Готовность и оплату меняют акты и ERP, не личные отметки чек-листа. */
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

  setStagePayment(stageId, patch: GanttPaymentPatch) {
    patchStage(stageId, (stage) => {
      const nextPercent =
        patch.percentPaid ?? (patch.status === 'paid' ? 100 : stage.payment.percentPaid);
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

  resetModel() {
    const seed = useGanttStore.getState().gantt_seed;
    if (!seed) return;
    hydratePayload(structuredClone(seed));
  },
};
