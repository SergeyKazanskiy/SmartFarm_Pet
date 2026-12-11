"use client";

import { useEffect } from "react";
import { useOverlayStore } from "@/stores/useOverlayStore";
import PopupContainer from "./PopupContainer";
import ModalContainer from "./ModalContainer";

/*
  PopupWrapper — рендерит активный оверлей (popup или modal).
  Заменяет OverlayProvider (тот оборачивал ещё и children — теперь children
  живут в main в RootLayout, а оверлеи рендерятся здесь).
*/

export function PopupWrapper() {
	const activeOverlay = useOverlayStore((s) => s.activeOverlay);
	const closeOverlay = useOverlayStore((s) => s.closeOverlay);

	// Escape закрывает активный оверлей
	useEffect(() => {
		if (!activeOverlay) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") closeOverlay();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [activeOverlay, closeOverlay]);

	if (!activeOverlay) return null;
	const Feature = activeOverlay.component;

	if (activeOverlay.type === "popup") {
		return (
			<PopupContainer position={activeOverlay.position}>
				<Feature />
			</PopupContainer>
		);
	}

	return (
		<ModalContainer size={activeOverlay.size} title={activeOverlay.title}>
			<Feature />
		</ModalContainer>
	);
}