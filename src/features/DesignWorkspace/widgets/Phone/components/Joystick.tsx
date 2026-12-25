"use client";

// Джойстик 8 направлений с пустым центром (3×3). Авто-повтор при удержании.

import { useEffect, useRef } from "react";
import { JOYSTICK_REPEAT_DELAY_MS, JOYSTICK_REPEAT_INTERVAL_MS } from "../../../types";
import { handleJoystickMove } from "../../../stores/actions/designer.actions";
import { ArrowUpIcon, ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Джойстик 3×3 с пустым центром.
 * Кнопки крупнее (140×140 контейнер). Удержание — авто-повтор.
 */

interface Dir {
  dx: -1 | 0 | 1; // Сдвиг по X
  dy: -1 | 0 | 1; // Сдвиг по Y (SVG-нативный: вверх = -1)
  icon: React.ReactNode; // Иконка
  rotate?: number;        // Угол поворота (для диагоналей)
}

export function Joystick() {
  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-1 w-[140px] h-[140px] mx-auto">
      {JOY_BUTTONS.map((dir, i) => {
        // Пустой центр
        if (!dir) return <div key={i} className="pointer-events-none" />;
        return (
          <JoyButton key={i} dx={dir.dx} dy={dir.dy}>
            <span style={dir.rotate ? { transform: `rotate(${dir.rotate}deg)` } : undefined} className="inline-flex">
              {dir.icon}
            </span>
          </JoyButton>
        );
      })}
    </div>
  );
}

/** Одна кнопка джойстика с авто-повтором. */
function JoyButton({ dx, dy, children }: { dx: -1 | 0 | 1; dy: -1 | 0 | 1; children: React.ReactNode }) {
  const delayRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  const start = () => {
    handleJoystickMove(dx, dy);
    delayRef.current = window.setTimeout(() => {
      intervalRef.current = window.setInterval(() => handleJoystickMove(dx, dy), JOYSTICK_REPEAT_INTERVAL_MS);
    }, JOYSTICK_REPEAT_DELAY_MS);
  };

  const stop = () => {
    if (delayRef.current) { clearTimeout(delayRef.current); delayRef.current = null; }
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  };

  useEffect(() => stop, []);

  return (
    <button
      type="button"
      onMouseDown={start}
      onMouseUp={stop}
      onMouseLeave={stop}
      className={cn(
        "flex items-center justify-center",
        "rounded-[var(--radius-sm)] border border-border bg-surface",
        "text-foreground hover:bg-accent transition-colors duration-fast",
        "active:bg-accent/60",
      )}
      data-interactive
    >
      {children}
    </button>
  );
}

const UP = <ArrowUpIcon className="w-5 h-5" />;
const DOWN = <ArrowDownIcon className="w-5 h-5" />;
const LEFT = <ArrowLeftIcon className="w-5 h-5" />;
const RIGHT = <ArrowRightIcon className="w-5 h-5" />;

// 9 ячеек 3×3: пустой центр на позиции 5 (index 4)
const JOY_BUTTONS: (Dir | null)[] = [
  { dx: -1, dy: -1, icon: UP, rotate: -45 },   // NW
  { dx: 0, dy: -1, icon: UP },                 // N
  { dx: 1, dy: -1, icon: UP, rotate: 45 },     // NE
  { dx: -1, dy: 0, icon: LEFT },               // W
  null,                                         // Center (пусто)
  { dx: 1, dy: 0, icon: RIGHT },               // E
  { dx: -1, dy: 1, icon: DOWN, rotate: 45 },   // SW
  { dx: 0, dy: 1, icon: DOWN },                // S
  { dx: 1, dy: 1, icon: DOWN, rotate: -45 },   // SE
];