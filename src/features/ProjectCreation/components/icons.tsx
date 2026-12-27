/**
 * Набор SVG-иконок и предметных иллюстраций для фичи ProjectCreation.
 * Все цвета наследуются через currentColor от Tailwind-токенов темы.
 */

import type { DocId, OperationId, RoleId } from "../types/types";

interface IconProps {
  className?: string; // Дополнительные классы (размер, цвет)
}

/** Иконка роли: Директор (стратегическое управление, принятие заказов). */
export function DirectorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M22 14l5 5 5-7 5 7 5-5-2 9H24l-2-9z" />
      <circle cx="32" cy="28" r="5.5" />
      <path d="M15 54V41c0-6.8 7-10.5 17-10.5s17 3.7 17 10.5v13" />
      <path d="M26 36l6 8 6-8M32 44v10M12 54h40" />
      <path d="M20 42h4M40 42h4" opacity="0.6" />
    </svg>
  );
}

/** Иконка роли: Руководитель (оргструктура и распределение задач). */
export function ManagerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="32" cy="14" r="6" />
      <path d="M21 30v-2.5c0-5.2 4.8-8 11-8s11 2.8 11 8V30M32 30v7M14 37h36M14 37v6M32 37v6M50 37v6" />
      <rect x="7" y="43" width="14" height="12" rx="2" />
      <rect x="25" y="43" width="14" height="12" rx="2" />
      <rect x="43" y="43" width="14" height="12" rx="2" />
      <path d="M11 49h6M29 47.5h6M29 51h3.5M47 49.5l2 2 4-4" />
    </svg>
  );
}

/** Иконка роли: Исполнитель (каска, форма и рабочий инструмент). */
export function ExecutorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M21 21v-3a11 11 0 0122 0v3M16 21h32M28 10v10M36 10v10" />
      <circle cx="32" cy="28" r="5.5" />
      <path d="M15 54V43c0-6.5 7-10 17-10s17 3.5 17 10v11" />
      <path d="M24 40h16v10H24zM32 40v10M24 45h16" />
      <path d="M47 29l6-6M50 23l3 3" opacity="0.7" />
    </svg>
  );
}

/** Иконка роли: Куратор (контроль хода строительства с чек-листом). */
export function CuratorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="22" cy="18" r="6.5" />
      <path d="M9 53V41c0-6.5 5.6-10.5 13-10.5 4.2 0 7.6 1.5 10 4.2" />
      <rect x="34" y="24" width="22" height="30" rx="3" />
      <path d="M40 24v-4h10v4M39 34h12M39 41l2.5 2.5 6-6M39 48.5h9" />
    </svg>
  );
}

/** Универсальный диспетчер иконки роли. */
export function RoleIcon({ id, className }: IconProps & { id: RoleId }) {
  if (id === "director") return <DirectorIcon className={className} />;
  if (id === "manager") return <ManagerIcon className={className} />;
  if (id === "executor") return <ExecutorIcon className={className} />;
  return <CuratorIcon className={className} />;
}

/** Иллюстрация: Готовые решения (параметрический модуль теплицы). */
export function SolutionsGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M8 34V19L32 6l24 13v15H8zM8 19h48M20 34V19M32 34V19M44 34V19M8 39h48" />
      <path d="M20 12.5L32 19l12-6.5" opacity="0.55" />
    </svg>
  );
}

/** Иллюстрация: Технические знания (раскрытая книга). */
export function KnowledgeGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 5c7-2 12-1 16 2 4-3 9-4 16-2v15c-7-2-12-1-16 2-4-3-9-4-16-2V5zM20 7v15" />
      <path d="M8 10h6M8 14h5M26 10h6M27 14h5" opacity="0.55" />
    </svg>
  );
}

/** Иллюстрация: Проект / Цифровая модель (каркас с размерной сеткой). */
export function DigitalModelGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 65" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M9 29L40 12l31 17v24H9V29zM9 29h62M40 12v41M23 21v32M56 21v32M9 53l14-8h48" />
      <path d="M23 21l33 17M9 29l31 17 31-17" opacity="0.5" />
      <path strokeDasharray="3 3" d="M4 59h73M4 55v8M77 55v8" />
    </svg>
  );
}

/** Графика документа по идентификатору. */
export function DocumentGlyph({ id, className }: IconProps & { id: DocId }) {
  return (
    <svg viewBox="0 0 110 88" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {id === "schemes" && (
        <>
          <rect x="39" y="8" width="32" height="18" rx="2" />
          <path d="M55 26v15M19 41h72M19 41v13M55 41v13M91 41v13" />
          <rect x="5" y="54" width="28" height="23" rx="2" />
          <rect x="41" y="54" width="28" height="23" rx="2" />
          <rect x="77" y="54" width="28" height="23" rx="2" />
        </>
      )}
      {id === "tables" && (
        <>
          <rect x="7" y="10" width="96" height="68" rx="2" />
          <path d="M7 27h96M7 44h96M7 61h96M32 10v68M69 10v68" />
          <path d="M12 18h12M40 18h20M77 18h17" opacity="0.6" />
        </>
      )}
      {id === "drawings" && (
        <>
          <path d="M11 58l43-36 45 36H11zM22 58v18h65V58M36 75V57h18v18M65 64h12M5 82h98" />
          <path strokeDasharray="3 3" d="M11 12v46M99 12v46M11 15h88" opacity="0.6" />
        </>
      )}
      {id === "dashboards" && (
        <>
          <rect x="5" y="9" width="100" height="70" rx="3" />
          <path d="M5 24h100M55 24v55M5 51h50M63 69l8-15 9 6 17-24" />
          <circle cx="27" cy="38" r="8" />
          <path d="M27 30v8h8M15 59h25M15 65h17" opacity="0.65" />
        </>
      )}
      {id === "reports" && (
        <>
          <path d="M16 12h78M16 21h48M16 60h78M16 68h78M16 76h55" />
          <path d="M20 50V36h10v14M41 50V30h10v20M62 50V24h10v26M83 50V17h10v33" />
        </>
      )}
    </svg>
  );
}

/** Иконка нижних действий эксплуатации. */
export function OperationIcon({ id, className }: IconProps & { id: OperationId }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {id === "monitoring" && (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M5 11h3l2-5 3 8 2-4h4M12 17v4M8 21h8" />
        </>
      )}
      {id === "archive" && (
        <>
          <rect x="3" y="8" width="18" height="13" rx="2" />
          <path d="M2 4h20v4H2zM9 12h6M8 16h8" />
        </>
      )}
      {id === "statistics" && (
        <>
          <path d="M3 3v18h18M7 17v-5h3v5M12 17V9h3v8M17 17V6h3v11" />
          <path d="M6 10l4-4 3 2 5-4" />
        </>
      )}
    </svg>
  );
}