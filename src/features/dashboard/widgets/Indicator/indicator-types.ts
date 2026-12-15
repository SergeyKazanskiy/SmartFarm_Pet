import { ReactNode } from "react";

export type IndicatorFormatType = "currency" | "percent" | "weight" | "number";
export type IndicatorSize = "xs" | "sm" | "md" | "lg" | "xl";
export type IndicatorLayout = "card" | "compact" | "inline";
export type IndicatorStatus = "success" | "warning" | "danger" | "info" | "neutral";
export type ComparisonType = "target" | "previous" | "none";
export type DeltaMode = "difference" | "percentage";
export type IconPosition = "left" | "top" | "right";
export type TrendDirection = "up" | "down" | "auto";

export type ConditionOperator = ">" | ">=" | "<" | "<=" | "==" | "!=" | "between";

export interface IndicatorCondition {
  field?: "value" | "ratio" | "delta" | "deltaPct";
  operator: ConditionOperator;
  value: number;
  value2?: number; // Использование для оператора "between"
  status?: IndicatorStatus;
  color?: string; // CSS цвет или переменная
  label?: string;
  icon?: ReactNode;
}

export interface SecondaryMetric {
  label: string;
  value: number;
  direction?: TrendDirection;
  format?: (value: number) => string;
}

export interface IndicatorColorMap {
  success?: string;
  warning?: string;
  danger?: string;
  info?: string;
  neutral?: string;
}

// export interface IndicatorProps {
//   // Базовые данные
//   title?: string;
//   subtitle?: string;
//   caption?: string;
//   value: number;
//   target?: number;
//   targetMin?: number;
//   targetMax?: number;
//   previousValue?: number;

//   // Форматирование
//   prefix?: string;
//   suffix?: string;
//   unit?: string;
//   format?: IndicatorFormatType | ((n: number) => string);
//   formatter?: Intl.NumberFormat;

//   // Бизнес-логика
//   higherIsBetter?: boolean;
//   status?: IndicatorStatus;
//   comparison?: ComparisonType;
//   deltaMode?: DeltaMode;
//   conditions?: IndicatorCondition[];
//   secondaryMetrics?: SecondaryMetric[];

//   // Визуализация
//   layout?: IndicatorLayout;
//   size?: IndicatorSize;
//   icon?: ReactNode;
//   iconPosition?: IconPosition;
//   iconColor?: string;
//   iconSize?: number;
//   colors?: IndicatorColorMap;
//   history?: number[];

//   // Настройка видимости блоков
//   showTitle?: boolean;
//   showTarget?: boolean;
//   showTrend?: boolean;
//   showLabel?: boolean;
//   showSparkline?: boolean;
//   showIcon?: boolean;
//   showFooter?: boolean;

//   // Расширения для будущих визуализаций (Gauge, Progress Bar, Bullet и т.д.)
//   variant?: "standard" | "gauge" | "progress" | "bullet" | "radial";
//   tooltip?: ReactNode;

//   // Кастомизация
//   className?: string;
//   style?: React.CSSProperties;
// }


//New
export type IndicatorAggregation = "SUM" | "AVG" | "COUNT" | "MIN" | "MAX" | "LAST";

export interface IndicatorJsonConfig {
  id?: string;
  type: "Indicator";
  title?: string;
  subtitle?: string;
  caption?: string;
  
  // Привязка к источнику данных
  dataSource: string;
  field: string;                  // Поле для основного значения (value)
  comparisonField?: string;        // Поле для целевого/предыдущего значения (target / previousValue)
  aggregation?: IndicatorAggregation; // Агрегация (SUM, AVG и т.д.)

  // Бизнес-логика и форматирование
  target?: number;
  targetMin?: number;
  targetMax?: number;
  format?: IndicatorFormatType;
  unit?: string;
  prefix?: string;
  suffix?: string;
  higherIsBetter?: boolean;
  status?: IndicatorStatus;
  comparison?: ComparisonType;
  deltaMode?: DeltaMode;
  conditions?: IndicatorCondition[];
  
  // Отображение
  layout?: IndicatorLayout;
  size?: IndicatorSize;
  icon?: ReactNode; // Имя иконки или ReactNode
  
  // Флаги отображения
  showTitle?: boolean;
  showTarget?: boolean;
  showTrend?: boolean;
  showFooter?: boolean;
  
  visible?: boolean;
}

export interface IndicatorProps extends Partial<Omit<IndicatorJsonConfig, "format">> {
  // Возможность передать либо конфиг с источниками данных
  config?: IndicatorJsonConfig;
  dataSources?: Record<string, Record<string, unknown>[]>;
  
  // Или явные базовые значения (для прямого использования без JSON)
  value?: number;
  previousValue?: number;
  format?: IndicatorFormatType | ((n: number) => string);
  
  loading?: boolean;
  error?: string | null;
  className?: string;
  style?: React.CSSProperties;
}