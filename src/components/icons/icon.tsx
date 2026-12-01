import { getIconPath, type IconName } from "./icon-paths";
import { cn } from "@/utils/cn";

export type IconState = "active" | "inactive" | "disabled";

// Классы цветов — CSS-переменные, чтобы Tailwind видел статические строки
const stateTextClass: Record<IconState, string> = {
  active:   "text-[var(--color-icon-active)]",
  inactive: "text-[var(--color-icon-inactive)]",
  disabled: "text-[var(--color-icon-disabled)]",
};

// Пропсы — interface
interface IconProps {
  name: IconName;
  state?: IconState;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function Icon({ name, state = "inactive", size = 24, strokeWidth = 2, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn(stateTextClass[state], className)}
    >
      <path d={getIconPath(name)} />
    </svg>
  );
}