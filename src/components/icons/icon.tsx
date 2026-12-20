import { getIconPath, type IconName } from "./icon-paths";
import { cn } from "@/utils/cn";

export type IconState = "active" | "inactive" | "disabled";

const stateTextClass: Record<IconState, string> = {
  active: "text-[var(--color-icon-active)] scale-[calc(1+0.15*var(--intensity-scale,1))]",
  inactive: "text-[var(--color-icon-inactive)] scale-100",
  disabled: "text-[var(--color-icon-disabled)] scale-100",
};

interface IconProps {
  name: IconName;
  state?: IconState;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function Icon({ name, state = "inactive", size = 24, strokeWidth = 2, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false"
      className={cn(
        "origin-center transition-all duration-[calc(200ms/var(--speed-scale,1))]",
        stateTextClass[state],
        className
        )}
    >
      <path d={getIconPath(name)} />
    </svg>
  );
}