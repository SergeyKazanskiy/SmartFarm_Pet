// // ### Как объединить карточки и стрелки на едином холсте (`MimicDiagramCanvas.tsx`)

// // Ниже показан минимальный пример того, как `ResizeObserver` из `ProcessInfographicCard` мгновенно обновляет маршруты стрелок и положение бейджей грузов в Next.js:

// // ```tsx
// 'use client';

// import React, { useCallback, useMemo, useState } from 'react';
// import { ProcessNodeCard, ProcessEdgeConnection } from '@/types/mimic-diagram';
// import { ProcessInfographicCard } from './ProcessInfographicCard';
// import {
//   applyPhaseAutoLayout,
//   computeOrthogonalEdges,
// } from '@/lib/mimic/computeOrthogonalEdges';

// export function MimicDiagramCanvas({
//   initialNodes,
//   initialEdges,
// }: {
//   initialNodes: ProcessNodeCard[];
//   initialEdges: ProcessEdgeConnection[];
// }) {
//   // Храним реальные размеры карточек, полученные от ResizeObserver
//   const [measuredSizes, setMeasuredSizes] = useState<
//     Record<string, { width: number; height: number }>
//   >({});

//   const handleBoundsChange = useCallback(
//     (cardId: string, size: { width: number; height: number }) => {
//       setMeasuredSizes((prev) => {
//         const current = prev[cardId];
//         if (current && current.width === size.width && current.height === size.height) {
//           return prev;
//         }
//         return { ...prev, [cardId]: size };
//       });
//     },
//     []
//   );

//   // 1. Применяем актуальные габариты и пересчитываем координаты карточек по фазам
//   const layoutedNodes = useMemo(() => {
//     const updated = initialNodes.map((node) => {
//       const measured = measuredSizes[node.id];
//       if (!measured) return node;
//       return {
//         ...node,
//         layout: {
//           ...node.layout,
//           bounds: { ...node.layout.bounds, ...measured },
//         },
//       };
//     });
//     return applyPhaseAutoLayout(updated);
//   }, [initialNodes, measuredSizes]);

//   // 2. Строим ортогональные маршруты стрелок и позиции бейджей грузов
//   const routedEdges = useMemo(
//     () => computeOrthogonalEdges(layoutedNodes, initialEdges),
//     [layoutedNodes, initialEdges]
//   );

//   return (
//     <div className="relative h-[820px] w-full overflow-auto rounded-2xl border border-slate-800 bg-slate-950">
//       {/* Слой SVG-стрелок (под карточками) */}
//       <svg className="pointer-events-none absolute inset-0 h-full w-full min-w-[1600px]">
//         <defs>
//           <marker
//             id="arrow-flow"
//             viewBox="0 0 10 10"
//             refX="8"
//             refY="5"
//             markerWidth="6"
//             markerHeight="6"
//             orient="auto-start-reverse"
//           >
//             <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="oklch(0.72 0.14 240)" />
//           </marker>
//         </defs>

//         {routedEdges.map((edge) => (
//           <path
//             key={edge.edgeId}
//             d={edge.svgPathD}
//             fill="none"
//             stroke={
//               edge.flowType === 'rework'
//                 ? 'oklch(0.65 0.22 25)'
//                 : 'oklch(0.65 0.14 240)'
//             }
//             strokeWidth={2}
//             strokeDasharray={edge.flowType === 'rework' ? '6 4' : undefined}
//             markerEnd="url(#arrow-flow)"
//           />
//         ))}
//       </svg>

//       {/* Слой бейджей грузов поверх стрелок */}
//       {routedEdges.map(
//         (edge) =>
//           edge.cargoBadge &&
//           edge.badgePosition && (
//             <div
//               key={`${edge.edgeId}-badge`}
//               style={{
//                 left: edge.badgePosition.x,
//                 top: edge.badgePosition.y,
//               }}
//               className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-700 bg-slate-900/95 px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-slate-200 shadow-md"
//             >
//               {edge.cargoBadge.label}
//             </div>
//           )
//       )}

//       {/* Слой интерактивных карточек-инфографик */}
//       {layoutedNodes.map((node) => (
//         <div
//           key={node.id}
//           style={{
//             left: node.layout.bounds.x,
//             top: node.layout.bounds.y,
//           }}
//           className="absolute z-20 transition-all duration-200"
//         >
//           <ProcessInfographicCard
//             card={node}
//             onBoundsChange={handleBoundsChange}
//           />
//         </div>
//       ))}
//     </div>
//   );
// }