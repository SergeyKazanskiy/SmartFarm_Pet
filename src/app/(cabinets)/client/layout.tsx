"use client";

import { useState, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useClientState } from "@/stores/client/useClientState";
import { useClientData } from "@/stores/client/useClientData";
import { actions } from "@/stores/client/actions";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { usePropertiesStore } from "@/stores/usePropertiesStore";
import { useActionsStore } from "@/stores/useActionsStore";
import { useClientViews, useFlowItems, useViewItems } from "@/stores/client/useClientViews";
import { useAnimationLock } from "@/hooks/layouts/useAnimationLock";
import { useTranslations } from "@/hooks/useTranslations";

import { AsideToggle } from "@/components/ui/buttons/AsideToggle";
import { SlidingTrack } from "@/components/layouts/SlidingTrack";
import { FlowViewport } from "@/components/layouts/FlowViewport";
import { SlidingDrawer } from "@/components/layouts/SlidingDrawer";
import { IconsBar } from "@/components/lists/bars/IconsBar";
import { FileNavigator } from "@/components/lists/tree/FileNavigator";
import { PropertiesPanel } from "@/components/lists/properties/PropertiesPanel";
import { ActionsPanel } from "@/components/lists/actions/ActionsPanel";
import { ButtonsBar } from '@/components/lists/bars/ButtonsBar';
import { FlowTabs } from '@/components/lists/tabs/FlowTabs';
import { Surface } from "@/components/panels/Surface";
import { DropupSelect } from "@/components/lists/dropdowns/DropupSelect";
import { ProjectSelector } from '@/components/ui/fields/ProjectSelector';

/*
  ClientLayout — основной layout для клиентской части приложения.
  Содержит:
  - Заголовок с выбором проекта, этапами и их представлениями
  - Основную область с навигатором файлов, рабочей областью и панель со свойствами и действиями
  - Side-панели (левую и правую), которые можно скрывать/показывать
  - Использует локальное состояние для управления открытием/закрытием side-панелей
  - Использует сторы для получения данных проекта, категорий, дисциплин, файлов и действий
*/

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations();
  const addSectionText = t.str("actions.addSection") ?? "Добавить раздел";
  const duration = useSettingsStore((s) => s.drawerDuration);

	// Side-панели — локальное UI-состояние
	const [leftOpen, setLeftOpen] = useState(true); // Левая панель (навигатор файлов) открыта по умолчанию
	const [rightOpen, setRightOpen] = useState(true) // Правая панель (свойства и действия) открыта по умолчанию;
	const left = useAnimationLock(duration); // Левая панель — блокировка анимации при открытии/закрытии
	const right = useAnimationLock(duration); // Правая панель — блокировка анимации при открытии/закрытии

	// Сторы
	const state = useClientState(useShallow((s) => s)); // Получаем все состояние клиента (проект, категория, дисциплина, дерево файлов, менеджер)
	const data = useClientData(useShallow((d) => d)); // Получаем все данные клиента (список проектов, категорий, дисциплин, дерево файлов, этапы, представления)

	// Flow / View
	const flows = useFlowItems(); // Получаем список этапов проекта (flows) и текущий выбранный этап
	const views = useViewItems(); // Получаем список представлений (views) для текущего выбранного этапа и текущий выбранный view
	const flow_setActive = useClientViews((s) => s.flow_setActive); // Устанавливаем активный этап проекта (flow)
	const view_setActive = useClientViews((s) => s.view_setActive); // Устанавливаем активное представление (view) для текущего выбранного этапа

  // Свойства
  const propertiesGroups = usePropertiesStore((s) => s.groups); // Получаем группы свойств для текущего выбранного элемента
  const canUndo = usePropertiesStore((s) => s.past.length > 0); // Проверяем, есть ли действия для отмены
  const updateProperty = usePropertiesStore((s) => s.updateProperty); // Обновляем свойство элемента
  const undoProperty = usePropertiesStore((s) => s.undo); // Отменяем последнее действие изменения свойства
  
  // Действия
  const actions_items = useActionsStore((s) => s.items); // Получаем список действий для текущего выбранного элемента
  const action_perform = useActionsStore((s) => s.perform); // Выполняем действие для текущего выбранного элемента

  // Загрузка данных проекта при монтировании компонента
  useEffect(() => { void actions.projects_load(); }, []);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground mt-16">

			{/* Верхняя панель с навигацией по проекту, этапам и представлениям */}
      <Surface material="wood">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-3">
        
          <AsideToggle label="Скрытие навигатора" side="left" isOpen={leftOpen}
            onToggle={() => {
              if (left.locked) return;
              left.lock();
              setLeftOpen((v) => !v);
            }}
          />
          <ProjectSelector label="Выбор проекта" width="280px"
            items={data.project_items}
            selectedId={state.project_selected}
            onSelect={actions.project_select}
            onCreate={actions.project_create}
          />
          <FlowTabs label="Этапы проекта" className="min-w-0 flex-1 overflow-x-auto gap-0.5"
            items={flows.items}
            selectedId={flows.selectedId}
            onClick={flow_setActive}
          />
          <IconsBar label="Выбор представления" orientation="horizontal"
            items={views.items}
            selectedId={views.selectedId}
            onClick={view_setActive}
          />
          <AsideToggle label="Скрытие свойств" side="right" isOpen={rightOpen}
            onToggle={() => {
              if (right.locked) return;
              right.lock();
              setRightOpen((v) => !v);
            }}
          />
        
        </header>
      </Surface>
      
			{/* Основная область с навигатором файлов, рабочей областью и панель со свойствами и действиями */}		
      <section className="relative flex min-h-0 flex-1 overflow-hidden">

        {/* Перемещаемая область с навигатором и текущим представлением */}
        <SlidingTrack leftOpen={leftOpen} duration={duration}>
					<aside className="flex min-h-0 w-[var(--nav-w)] shrink-0">

            {/* Левая панель с выбором категории, дисциплины */}
						<nav className="flex w-14 min-h-0 shrink-0 flex-col justify-between border-r border-border p-[8px]">
              <ButtonsBar label="Выбор категории" flowDirection="vertical" textDirection="vertical"
                items={data.category_items}
                selectedId={state.category_activeId}
                onClick={actions.category_setActive}
              />
              <IconsBar label="Выбор дисциплины" orientation="vertical"
                items={data.discipline_items}
                selectedId={state.discipline_activeId}
                onClick={actions.discipline_setActive}
              />
            </nav>

            {/* Навигатор файлов и кнопка добавления раздела */}
            <nav className="flex min-h-0 flex-1 flex-col">
              <FileNavigator label="Навигатор файлов" className="min-h-0 flex-1 overflow-hidden"
                items={data.tree_items}
                selectedId={state.tree_selectedId}
                expandedIds={state.tree_expandedIds}
                isActive={state.manager_isActive}
                onFileSelect={actions.file_setActive}
                onFolderToggle={actions.folder_toggle}
              />
              <DropupSelect label="Добавить раздел" className="shrink-0 border-t border-border p-1.5"
                text={addSectionText}
                items={data.mark_items}
                disabled={state.mark_buttonDisabled}
                onSelect={actions.mark_select}
              />
            </nav>
          </aside>

          {/* Рабочая область с текущим представлением (view) */}
          <FlowViewport leftOpen={leftOpen} rightOpen={rightOpen} duration={duration}>
            {children}
          </FlowViewport>
        </SlidingTrack>

        {/* Правая панель со свойствами и действиями */}
        <SlidingDrawer side="right" open={rightOpen} duration={duration}>
          <Surface material="glass" className="p-2">

            <div className="flex min-h-0 flex-col gap-2">
              <PropertiesPanel label="Свойства" className="flex-[4] min-h-0"
                groups={propertiesGroups}
                onChange={updateProperty}
                onUndo={undoProperty}
                canUndo={canUndo}
              />
              <ActionsPanel label="Действия" className="flex-[1] min-h-0"
                items={actions_items}
                onAction={action_perform}
              />
            </div>
          </Surface>
        </SlidingDrawer>
      </section>
    </div>
  );
}
