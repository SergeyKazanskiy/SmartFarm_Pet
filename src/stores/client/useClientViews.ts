// src/stores/client/useClientViews.ts
//
// Flow / View кабинета клиента.
// ДВА УРОВНЯ:
//   1) Текущие flow_selectedId / view_selectedId — что показать прямо сейчас.
//   2) Транзиентная память viewByFlow — какой view был у каждого flow.
//      Живёт до смены файла (в file_setActive вызывается clearViewByFlow
//      или resetToFirst). НЕ персистится.
//
// Постоянная память «view для scope» (category/discipline) живёт
// в useClientState.view_selectedByScope и управляется actions.
//
// flow_setActive / view_setActive — чистые сеттеры. Оркестрация
// (сброс правой панели, запрос данных файла, сохранение в scope)
// вынесена в actions.set_flow / actions.set_view.

"use client";

import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { FLOW_IDS, type FlowId } from "@/settings/flows";
import { VIEWS, type ViewId } from "@/settings/views";
import { useTranslations } from "@/hooks/useTranslations";

/**
 * Привязка flow → доступные views. Специфична для кабинета клиента.
 * Для developer будет свой FLOW_META.
 */
export const FLOW_META: Record<FlowId, readonly ViewId[]> = {
  initial:      ["schema"],
  design:       ["schema", "model3d", "bpmn"],
  production:   ["kanban", "gantt"],
  delivery:     ["list"],
  installation: ["list"],
  launch:       ["list"],
  management:   ["list"],
};

// Валидация: приводим произвольный id к FlowId (fallback — первый flow).
function toFlowId(id: string | FlowId): FlowId {
  return (FLOW_IDS as readonly string[]).includes(id) ? (id as FlowId) : FLOW_IDS[0];
}

interface ClientViewsState {
  flow_selectedId: FlowId; // текущий flow (для FlowTabs)
  view_selectedId: ViewId; // текущий view (для IconsBar)
  viewByFlow: Partial<Record<FlowId, ViewId>>; // запоминаем view каждого flow, чтобы при переключении flow возвращаться к последнему view

  flow_setActive: (id: FlowId | string) => void; // переключить flow, запомнить view текущего flow в viewByFlow, выбрать view последнего flow (или первый, если нет сохранённого)
  view_setActive: (id: ViewId | string) => void; // переключить view, запомнить его в viewByFlow для текущего flow
  resetToFirst: () => void; // сбросить flow → первый, view → первый, viewByFlow → пустой
  clearViewByFlow: () => void; // очистить viewByFlow (вызывается при смене файла, чтобы не возвращаться к view предыдущего файла)
  setFlowView: (flowId: FlowId, viewId: ViewId) => void; // установить flow + view, очистить viewByFlow (вызывается при восстановлении flow/view из памяти scope)
}

export const useClientViews = create<ClientViewsState>()((set) => ({
  flow_selectedId: FLOW_IDS[0],
  view_selectedId: FLOW_META[FLOW_IDS[0]][0],
  viewByFlow: {},

  flow_setActive: (id) => {
    const flowId = toFlowId(id);
    set((s) => {
      // Запоминаем view текущего flow перед переключением
      const updated: Partial<Record<FlowId, ViewId>> = {
        ...s.viewByFlow,
        [s.flow_selectedId]: s.view_selectedId,
      };
      const saved = updated[flowId];
      // Если для нового flow есть валидный сохранённый view — берём его, иначе первый
      const nextView =
        saved && FLOW_META[flowId].includes(saved) ? saved : FLOW_META[flowId][0];
      return {
        flow_selectedId: flowId,
        view_selectedId: nextView,
        viewByFlow: updated,
      };
    });
  },

  view_setActive: (id) => {
    const viewId = id as ViewId;
    set((s) => ({
      view_selectedId: viewId,
      viewByFlow: { ...s.viewByFlow, [s.flow_selectedId]: viewId },
    }));
  },

  resetToFirst: () =>
    set({
      flow_selectedId: FLOW_IDS[0],
      view_selectedId: FLOW_META[FLOW_IDS[0]][0],
      viewByFlow: {},
    }),

  clearViewByFlow: () => set({ viewByFlow: {} }),

  setFlowView: (flowId, viewId) =>
    set({
      flow_selectedId: flowId,
      view_selectedId: viewId,
      viewByFlow: {},
    }),
}));

// ───────────────────────────────────────────────────────────
// Селекторы с локализацией — пересобираются при смене языка.
// ───────────────────────────────────────────────────────────

/** Список flow для FlowTabs (id + локализованное имя). */
export function useFlowItems() {
  const t = useTranslations();
  const selectedId = useClientViews((s) => s.flow_selectedId);
  return {
    items: FLOW_IDS.map((id) => ({
      id,
      name: t.str(`flows.${id}`) ?? id,
    })),
    selectedId,
  };
}

/** Список view текущего flow для IconsBar. */
export function useViewItems() {
  const t = useTranslations();
  const { flowId, viewId } = useClientViews(
    useShallow((s) => ({ flowId: s.flow_selectedId, viewId: s.view_selectedId })),
  );
  return {
    items: FLOW_META[flowId].map((id) => ({
      id,
      name: t.str(`views.${id}`) ?? id,
      iconName: VIEWS[id].icon,
    })),
    selectedId: viewId,
  };
}

/** Текущий flow + view (для page.tsx). */
export function useActiveFlowView() {
  return useClientViews(
    useShallow((s) => ({ flowId: s.flow_selectedId, viewId: s.view_selectedId })),
  );
}