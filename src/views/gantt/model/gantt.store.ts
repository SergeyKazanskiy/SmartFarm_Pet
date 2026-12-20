'use client';

import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';

import { GANTT_WEEK_WIDTH_DEFAULT } from './gantt.constants';
import type { GanttStore } from './gantt.types';

/** Пустое состояние: данные приходят из JSON через ganttActions.hydrate / load. */
export const ganttInitialState: GanttStore = {
  // данные
  gantt_meta: null, // данные проекта, этапов и треков
  gantt_lifecycles: [], // жизненные циклы (состояния) задач, которые могут быть скрыты
  gantt_stages: [], // этапы проекта, которые могут быть скрыты
  gantt_tracks: [], // треки задач, которые могут быть скрыты
  gantt_cells: {}, // данные ячеек графика (задачи, события, вехи)
  gantt_seed: null, // данные для генерации графика (для тестов)
  gantt_loadStatus: 'idle', // состояние загрузки данных: idle | loading | success | error
  gantt_loadError: null,

  // интерфейс
  gantt_selectedStageId: null, // выбранный этап (для фильтрации треков и задач)
  gantt_selectedTrackId: null, // выбранный трек (для фильтрации задач)
  gantt_weekWidth: GANTT_WEEK_WIDTH_DEFAULT, // ширина недели в пикселях (для масштабирования графика)
  gantt_showPrep: true, // показывать подготовительные задачи (для фильтрации задач)
  gantt_hiddenLifecycleIds: [], // скрытые жизненные циклы (для фильтрации задач)
  gantt_viewMode: 'chart', // режим отображения графика: chart | list
  gantt_detailOpen: false,
};

export const useGanttStore = create<GanttStore>()(() => ({ ...ganttInitialState }));

/** Данные графика: подписка только на них, интерфейс не дёргает перерисовку. */
export const useGanttData = () =>
  useGanttStore(
    useShallow((state) => ({
      gantt_meta: state.gantt_meta,
      gantt_lifecycles: state.gantt_lifecycles,
      gantt_stages: state.gantt_stages,
      gantt_tracks: state.gantt_tracks,
      gantt_cells: state.gantt_cells,
      gantt_loadStatus: state.gantt_loadStatus,
      gantt_loadError: state.gantt_loadError,
    })),
  );

/** Состояние интерфейса: выделение, масштаб, фильтры. */
export const useGanttUi = () =>
  useGanttStore(
    useShallow((state) => ({
      gantt_selectedStageId: state.gantt_selectedStageId,
      gantt_selectedTrackId: state.gantt_selectedTrackId,
      gantt_weekWidth: state.gantt_weekWidth,
      gantt_showPrep: state.gantt_showPrep,
      gantt_hiddenLifecycleIds: state.gantt_hiddenLifecycleIds,
      gantt_viewMode: state.gantt_viewMode,
      gantt_detailOpen: state.gantt_detailOpen,
    })),
  );
