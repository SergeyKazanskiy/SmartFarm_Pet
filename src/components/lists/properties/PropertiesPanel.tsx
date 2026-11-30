"use client";

import { IconButton } from "@/components/icons/icon-button";
import type { PropertyGroup, PropertyItem, PropertyValue } from "@/types/properties";
import { cn } from "@/utils/cn";
import { Input, Select, Slider } from "@/components/ui/inputs";

/*
  Панель свойств (PropertiesPanel) для редактирования свойств объекта.
  Свойства сгруппированы в аккордеоны (<details>).
  Поддерживает текстовые, числовые, селект и слайдер.
  Может иметь Undo (откат к предыдущему состоянию).
*/

// Фолбэк для пустого состояния, пока нет ключа в словаре
const DEFAULT_EMPTY = "Нет доступных свойств";
const UNDO_LABEL = "Отменить";

interface PropertiesPanelProps {
  label?: string; // Для разработчика: назначение панели. Не рендерится.
  groups: PropertyGroup[];
  emptyText?: string; // Фолбэк — DEFAULT_EMPTY
  onChange: (groupId: string, propId: string, value: PropertyValue) => void;
  onUndo?: () => void;
  canUndo?: boolean;
  className?: string;
}

// Рендерит контрол по типу свойства
function renderControl(
  groupId: string,
  item: PropertyItem,
  onChange: PropertiesPanelProps["onChange"],
) {
  switch (item.type) {
    case "text":
    case "number":
      return (
        <Input
          type={item.type}
          value={item.value}
          placeholder={item.placeholder}
          onChange={(v) => onChange(groupId, item.id, v)}
        />
      );
    case "select":
      return (
        <Select
          value={item.value}
          options={item.options}
          onChange={(v) => onChange(groupId, item.id, v)}
        />
      );
    case "range":
      return (
        <Slider
          value={item.value}
          min={item.min}
          max={item.max}
          step={item.step}
          unit={item.unit}
          onChange={(v) => onChange(groupId, item.id, v)}
        />
      );
  }
}

// Одна группа свойств: аккордеон на <details>
function GroupView({ group, onChange }: { group: PropertyGroup; onChange: PropertiesPanelProps["onChange"] }) {
  return (
    <details
      open={group.defaultOpen ?? true}
      className="group rounded-[var(--radius-md)] border border-border bg-muted/30 p-2"
    >
      <summary className="flex cursor-pointer list-none items-center gap-1.5 select-none text-xs font-[var(--font-weight-semibold)] text-foreground [&::-webkit-details-marker]:hidden">
        <svg
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-90"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
        <span className="truncate">{group.title}</span>
      </summary>

      <dl className="mt-2 divide-y divide-border border-t border-border pt-2">
        {group.items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[100px_1fr] items-center gap-3 py-1.5 text-sm first:pt-0 last:pb-0"
          >
            <dt className="truncate text-xs text-muted-foreground" title={item.label}>
              {item.label}
            </dt>
            <dd className="min-w-0">{renderControl(group.id, item, onChange)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

// Панель свойств (PropertiesPanel) для редактирования свойств объекта.
export function PropertiesPanel({ groups, emptyText, onChange, onUndo, canUndo = false, className }: PropertiesPanelProps) {
  const empty = emptyText ?? DEFAULT_EMPTY;

  return (
    <section
      className={cn(
        "flex min-h-0 w-full flex-col overflow-hidden text-sm text-foreground",
        className,
      )}
    >
      {onUndo && (
        <div className="flex shrink-0 justify-end px-1 pb-1">
          <IconButton
            name="undo"
            label={UNDO_LABEL}
            state={canUndo ? "inactive" : "disabled"}
            size={16}
            buttonSize={28}
            onClick={canUndo ? onUndo : undefined}
          />
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-auto">
        {groups.length === 0 ? (
          <p className="text-sm text-muted-foreground">{empty}</p>
        ) : (
          <div className="space-y-3">
            {groups.map((g) => (
              <GroupView key={g.id} group={g} onChange={onChange} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}