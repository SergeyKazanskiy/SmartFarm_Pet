"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useWeatherStore } from "@/stores/useWeatherStore";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { usePresence } from "@/hooks/usePresence";
import WeatherCanvas from "@/features/settings/Weather/WeatherCanvas";

const DARK_MS = 300;
const WEATHER_MS = 3000;

/*
  WeatherBackdrop — фон-подложка под оверлеями.
  - popup  → top: var(--app-header-h), z-20 (Navbar и PopupContainer выше)
  - modal  → top: 0, z-40 (Navbar перекрыт, ModalContainer выше)
  - canvas монтируется только пока погода видима; usePresence держит его
    exitMs после выключения — чтобы fade-out тоже проиграл.
  - isMounted: guard от SSR, где document.body недоступен.
*/

export default function WeatherBackdrop() {
	const showWeather = useWeatherStore((s) => s.showWeather);
	const activeOverlay = useOverlayStore((s) => s.activeOverlay);
	const closeOverlay = useOverlayStore((s) => s.closeOverlay);

	// SSR-guard: document доступен только на клиенте
	const [isMounted, setIsMounted] = useState(false);
	useEffect(() => setIsMounted(true), []); // Это сработает только на клиенте, после монтирования компонента

	// Позиция контейнера: обновляется только когда overlay активен,
	// и сохраняется на время fade-out после close.
	const [persistedMode, setPersistedMode] = useState<"popup" | "modal">("popup");
	useEffect(() => {
		if (activeOverlay) {
			setPersistedMode(activeOverlay.type === "modal" ? "modal" : "popup");
		}
	}, [activeOverlay]);

	const isOpen = Boolean(activeOverlay); // Оверлей открыт, если есть активный оверлей
	const isModal = activeOverlay?.type === "modal"; // Это нужно, чтобы правильно выставлять z-index и top для разных типов оверлеев
	const isPopup = activeOverlay?.type === "popup";
	const weatherVisible = isOpen && showWeather; // Погода видима только если открыт оверлей и включена в настройках
	const darkVisible = isOpen && !showWeather; // Тёмный слой видим, если открыт оверлей, но погода выключена

	const canvasPresence = usePresence(weatherVisible, WEATHER_MS); // usePresence нужен, чтобы canvas оставался в DOM на время fade-out, даже если погода выключена

	if (!isMounted) return null;

	return createPortal(
		<div
			className={`pointer-events-none fixed inset-x-0 bottom-0 ${
				persistedMode === "modal"
					? "top-0 z-40"
					: "top-[var(--app-header-h)] z-20"
			}`}
		>
			{/* Тёмный слой */}
			<div
				aria-hidden="true"
				onClick={darkVisible ? closeOverlay : undefined}
				style={{ transitionDuration: `${DARK_MS}ms` }}
				className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${
					darkVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
			/>

			{/* Погодный слой */}
			<div
				onClick={weatherVisible ? closeOverlay : undefined}
				style={{ transitionDuration: `${WEATHER_MS}ms` }}
				className={`absolute inset-0 cursor-pointer overflow-hidden transition-opacity ${
					weatherVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
			>
				{canvasPresence.mounted && <WeatherCanvas />}
			</div>
		</div>,
		document.body,
	);
}