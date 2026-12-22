// "use client";

// import { useEffect, type ReactNode } from "react";
// import { useOverlayStore } from "@/stores/useOverlayStore";
// import MainBackdrop from "../components/overlays/MainBackdrop";
// import HeaderShield from "../components/overlays/HeaderShield";
// import PopupContainer from "../components/overlays/PopupContainer";
// import ModalContainer from "../components/overlays/ModalContainer";
// import WeatherBackdrop from "@/components/overlays/WeatherBackdrop"

// /*
// 	Компонент провайдера для управления оверлеями.
// 	Используется в layout.tsx.
// */

// type Props = {
//   children: ReactNode;
// };

// export default function OverlayProvider({ children }: Props) {
//   const activeOverlay = useOverlayStore((state) => state.activeOverlay);
//   const closeOverlay = useOverlayStore((state) => state.closeOverlay);

// 	// Обработчик нажатия клавиши Escape для закрытия активного оверлея.
//   useEffect(() => {
//     if (!activeOverlay) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         closeOverlay();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => { window.removeEventListener("keydown", handleKeyDown);};

//   }, [activeOverlay, closeOverlay]);

// 	// Получаем компонент активного оверлея, если он есть.
//   const Feature = activeOverlay?.component;

//   return (
// 		<div>
//       {children}

//       {activeOverlay && (
//         <>
// 					<WeatherBackdrop onClick={closeOverlay}/>
//           <HeaderShield />

//           {activeOverlay.type === "popup" && Feature && (
//             <PopupContainer position={activeOverlay.position}>
//               <Feature />
//             </PopupContainer>
//           )}

//           {activeOverlay.type === "modal" && Feature && (
//             <ModalContainer size={activeOverlay.size}>
//               <Feature />
//             </ModalContainer>
//           )}
//         </>
//       )}
//     </div>
//   );
// }
