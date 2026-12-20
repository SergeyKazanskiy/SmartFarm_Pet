import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
}

// Базовый оберточный SVG-компонент
const IconBase: React.FC<IconProps> = ({
  size = 20,
  strokeWidth = 2,
  className = "",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${className}`}
    {...props}
  >
    {children}
  </svg>
);

// 1. TrendingUp (Зеленая стрелка вверх)
export const TrendingUp: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </IconBase>
);

// 2. TrendingDown (Красная стрелка вниз)
export const TrendingDown: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </IconBase>
);

// 3. AlertTriangle (Предупреждение / Warning)
export const AlertTriangle: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </IconBase>
);

// 4. AlertOctagon (Критическая авария / Danger)
export const AlertOctagon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </IconBase>
);

// 5. AlertCircle (Общий Alert)
export const AlertCircle: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </IconBase>
);

// 6. Info (Информация / Инфо-блок)
export const Info: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </IconBase>
);

// 7. CheckCircle2 / Check (Успех / Галочка)
export const CheckCircle2: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);

export const Check: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="20 6 9 17 4 12" />
  </IconBase>
);

// 8. X (Крестик закрытия модального окна)
export const X: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </IconBase>
);

// 9. FileText (Документы в модальном окне)
export const FileText: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </IconBase>
);

// 10. User (Ответственные лица)
export const User: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </IconBase>
);


// 3. BarChart2 (Столбчатая диаграмма)
export const BarChart2: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </IconBase>
);

// 4. ArrowUp (Стрелка вверх)
export const ArrowUp: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </IconBase>
);

// 5. ArrowDown (Стрелка вниз)
export const ArrowDown: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </IconBase>
);

// 6. Minus (Минус / Горизонтальная линия)
export const Minus: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="5" y1="12" x2="19" y2="12" />
  </IconBase>
);

// 7. ZoomIn (Лупа с плюсом)
export const ZoomIn: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </IconBase>
);

// 8. ZoomOut (Лупа с минусом)
export const ZoomOut: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </IconBase>
);

// 9. RefreshCw (Обновление по часовой стрелке)
export const RefreshCw: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M3 22v-6h6" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
  </IconBase>
);

// 10. Download (Скачивание / Стрелка вниз к линии)
export const Download: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </IconBase>
);

// 11. ChevronRight (Шеврон вправо)
export const ChevronRight: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="9 18 15 12 9 6" />
  </IconBase>
);

// 12. ChevronDown (Шеврон вниз)
export const ChevronDown: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="6 9 12 15 18 9" />
  </IconBase>
);

// ChevronUp (Шеврон вверх)
export const ChevronUp: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="18 15 12 9 6 15" />
  </IconBase>
);

// 13. MoreVertical (Три вертикальные точки)
export const MoreVertical: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="5" r="1" fill="currentColor" />
    <circle cx="12" cy="19" r="1" fill="currentColor" />
  </IconBase>
);

// 14. ChevronsUpDown (Двойной шеврон вверх/вниз)
export const ChevronsUpDown: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="7 15 12 20 17 15" />
    <polyline points="17 9 12 4 7 9" />
  </IconBase>
);

// 15. ChevronLeft (Шеврон влево)
export const ChevronLeft: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="15 18 9 12 15 6" />
  </IconBase>
);

// 16. Search (Лупа / Поиск)
export const Search: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </IconBase>
);

// 17. Columns (Колонки / Столбцы таблицы)
export const Columns: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M12 3v18" />
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
  </IconBase>
);

// CheckCircle (Круг с галочкой)
export const CheckCircle: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </IconBase>
);

// Clock (Часы)
export const Clock: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </IconBase>
);

// Package (Коробка / Посылка)
export const Package: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
    <polygon points="12 22.08 12 12 3 6.92 3 17.08 12 22.08" />
    <polygon points="12 22.08 12 12 21 6.92 21 17.08 12 22.08" />
    <polygon points="12 2 21 6.92 12 12 3 6.92 12 2" />
    <line x1="3.27" y1="6.96" x2="12" y2="12.01" />
  </IconBase>
);

// DollarSign (Знак доллара)
export const DollarSign: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </IconBase>
);

// Activity (Пульс / Активность)
export const Activity: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </IconBase>
);

// Truck (Грузовик / Доставка)
export const Truck: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </IconBase>
);

// Zap (Молния)
export const Zap: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </IconBase>
);
