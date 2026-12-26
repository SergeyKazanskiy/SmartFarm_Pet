"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import {
  ENTER_DURATION_MS,
  WING_CARD_GAP_CLASS,
  WING_SCALE_START,
  WING_START_OFFSET_PX,
} from "../types";

/**
 * Крыло бабочки: при появлении разъезжается и растёт с 50% до 100%,
 * при закрытии плавно стягивается к центру через отдельный keyframe.
 */

interface Props {
  side: "left" | "right"; // Сторона крыла
  isClosing: boolean; // Идёт ли сворачивание по кнопке «Назад»
  children: ReactNode; // Карточки типов продукта
}

export function ButterflyWingTrack({ side, isClosing, children }: Props) {
  const offsetX = side === "left" ? WING_START_OFFSET_PX : -WING_START_OFFSET_PX;
  const enterName = side === "left" ? "wpWingEnterLeft" : "wpWingEnterRight";
  const exitName = side === "left" ? "wpWingExitLeft" : "wpWingExitRight";
  const activeAnim = isClosing ? exitName : enterName;

  const style: CSSProperties = {
    transformOrigin: side === "left" ? "right center" : "left center",
    animationName: activeAnim,
    animationDuration: `${ENTER_DURATION_MS}ms`,
    animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
    animationFillMode: "both",
  };

  return (
    <div
      key={isClosing ? "closing" : "entering"}
      style={style}
      className={cn("flex flex-col", WING_CARD_GAP_CLASS)}
    >
      <style>{`
        @keyframes ${enterName} {
          0% {
            opacity: 0;
            transform: translateX(${offsetX}px) scale(${WING_SCALE_START});
          }
          100% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
        }
        @keyframes ${exitName} {
          0% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateX(${offsetX}px) scale(${WING_SCALE_START});
          }
        }
      `}</style>
      {children}
    </div>
  );
}