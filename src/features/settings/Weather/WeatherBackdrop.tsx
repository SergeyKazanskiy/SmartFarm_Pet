"use client";

import { createPortal } from "react-dom";
import { useWeatherStore } from "@/stores/useWeatherStore";
import { useOverlayStore } from "@/stores/useOverlayStore";
import WeatherCanvas from "./WeatherCanvas";

/*
  WeatherBackdrop — общий фон-подложка под оверлеями.
  - Позиция: fixed, НИЖЕ шапки (top-[var(--app-header-h)]).
  - z-20: ниже PopupContainer (z-30) и ModalContainer (z-50) — оверлеи
    кликабельны поверх backdrop.
  - Два слоя: обычное затемнение + погода (взаимоисключающие).
  - Клик по видимому слою вызывает onClick (закрыть popup). Скрытый слой
    имеет pointer-events-none — не перехватывает клики.
*/

interface Props {
  onClick?: () => void;
}

export default function WeatherBackdrop({ onClick }: Props) {
  const showWeather = useWeatherStore((state) => state.showWeather);
  const activeOverlay = useOverlayStore((state) => state.activeOverlay);

  if (!activeOverlay) return null;

  const isWeatherVisible = showWeather;
  const isOverlayVisible = !showWeather;

  return createPortal(
    <div className="fixed inset-x-0 bottom-0 top-[var(--app-header-h)] z-20">
      {/* Слой 1: обычное затемнение */}
      <div
        aria-hidden="true"
        onClick={isOverlayVisible ? onClick : undefined}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-all duration-500 ${
          isOverlayVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Слой 2: погода */}
      <div
        onClick={isWeatherVisible ? onClick : undefined}
        className={`absolute inset-0 cursor-pointer transition-opacity duration-[2000ms] ${
          isWeatherVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {isWeatherVisible && <WeatherCanvas />}
      </div>
    </div>,
    document.body
  );
}