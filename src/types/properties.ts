// Контракты для PropertiesPanel. Хранилище и UI работают с этими типами.
// label — уже локализован (приходит из данных компонента в (C)).

export type PropertyValue = string | number;

interface BaseProperty {
  id: string;
  label: string;
}

export interface TextProperty extends BaseProperty {
  type: "text" | "number";
  value: string | number;
  placeholder?: string;
}

export interface SelectProperty extends BaseProperty {
  type: "select";
  value: string;
  options: { label: string; value: string }[];
}

export interface RangeProperty extends BaseProperty {
  type: "range";
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

export type PropertyItem = TextProperty | SelectProperty | RangeProperty;

export interface PropertyGroup {
  id: string;
  title: string;
  defaultOpen?: boolean; // default: true
  items: PropertyItem[];
}