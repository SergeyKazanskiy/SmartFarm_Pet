// features/ProcessStage/components/icons.tsx
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Инлайн SVG-иконки ProcessStage (без внешних библиотек).
 * Размер — w-[1em] h-[1em], зависит от font-size родителя.
 */

interface IconProps {
  className?: string; // Классы размера и цвета
}

const base = "w-[1em] h-[1em]";

export const ClipboardIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <rect x="4" y="3" width="8" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <rect x="6" y="2" width="4" height="2" rx="0.5" fill="currentColor" />
    <path d="M6 7h4M6 9.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const SlidersIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M2 5h8M12 5h2M2 11h2M6 11h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="11" cy="5" r="1.5" fill="currentColor" />
    <circle cx="5" cy="11" r="1.5" fill="currentColor" />
  </svg>
);

export const BookIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path
      d="M2 3.5c2-0.5 4-0.5 6 0.5v9c-2-1-4-1-6-0.5v-9zM14 3.5c-2-0.5-4-0.5-6 0.5v9c2-1 4-1 6-0.5v-9z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const UsersIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M2 13c0-2 2-3 4-3s4 1 4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="11.5" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M11 13c0-1.5 1-2.5 2.5-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const PackageIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M8 2l5 2.5v7L8 14l-5-2.5v-7L8 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M3 4.5L8 7l5-2.5M8 7v7" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const WrenchIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M11 3l2 2-5 5-2 3-2-2 3-2 4-6z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

export const GitBranchIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <circle cx="4" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="4" cy="13" r="1.5" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="12" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M4 4.5v7M4 8c3 0 5-1 6.5-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const WarningIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M8 2l6 11H2L8 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M8 6.5v3M8 11.5h0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const CloseIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M4 4l8 8M12 4L4 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const CheckIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronUpIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path
      d="M4 10l4-4 4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChevronDownIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path
      d="M4 6l4 4 4-4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Резолвит iconHint из TASK_POPUP_ITEMS в ReactNode-иконку.
 */
export function getPopupIcon(hint: string): ReactNode {
  switch (hint) {
    case "Sliders": return <SlidersIcon />;
    case "BookOpen": return <BookIcon />;
    case "Users": return <UsersIcon />;
    case "Package": return <PackageIcon />;
    case "Wrench": return <WrenchIcon />;
    case "GitBranch": return <GitBranchIcon />;
    default: return null;
  }
}

export const PlusIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const TrashIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M3 5h10M6 5V3.5h4V5M5 5l.5 8.5h5L11 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SaveIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M3 3h8l2 2v8H3V3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M5 3v3h5V3M5 13V9h6v4" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const ArrowUpIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M8 3v10M8 3L4 7M8 3l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowDownIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <path d="M8 13V3M8 13l-4-4M8 13l4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ImageIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn(base, className)} aria-hidden="true">
    <rect x="2.5" y="3.5" width="11" height="9" rx="1" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="6" cy="7" r="1" fill="currentColor" />
    <path d="M3 12l3-3 2 2 2-3 3 4" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);