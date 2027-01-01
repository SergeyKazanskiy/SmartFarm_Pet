// import {
//     ProcessNodeCard,
//     ProcessEdgeConnection,
//     PortSide,
//   } from '@/types/mimic-diagram';
  
//   // ============================================================================
//   // 1. ВЫХОДНЫЕ ТИПЫ ДЛЯ SVG-СЛОЯ СТРЕЛОК И БЕЙДЖЕЙ
//   // ============================================================================
  
//   export interface Point {
//     x: number;
//     y: number;
//   }
  
//   export interface RoutedEdgeResult {
//     edgeId: string;
//     flowType: ProcessEdgeConnection['flowType'];
//     /** Готовая строка атрибута d для SVG <path> */
//     svgPathD: string;
//     /** Массив опорных точек маршрута */
//     waypoints: Point[];
//     /** Координаты центра бейджа груза на самом длинном сегменте линии */
//     badgePosition: Point | null;
//     cargoBadge?: ProcessEdgeConnection['cargoBadge'];
//   }
  
//   export interface LayoutConfig {
//     /** Отступ холста слева и сверху (px) */
//     canvasPaddingX: number;
//     canvasPaddingY: number;
//     /** Горизонтальный коридор между фазами для прокладки стрелок и бейджей (px) */
//     phaseColumnGap: number;
//     /** Вертикальный зазор между карточками внутри одной фазы (px) */
//     verticalCardGap: number;
//     /** Радиус скругления углов ортогональной ломаной (px) */
//     cornerRadius: number;
//   }
  
//   const DEFAULT_LAYOUT_CONFIG: LayoutConfig = {
//     canvasPaddingX: 48,
//     canvasPaddingY: 48,
//     phaseColumnGap: 180,
//     verticalCardGap: 48,
//     cornerRadius: 10,
//   };
  
//   // ============================================================================
//   // 2. АВТО-РАСКЛАДКА КАРТОЧЕК ПО ФАЗАМ (С УЧЕТОМ RESIZE OBSERVER)
//   // ============================================================================
  
//   /**
//    * Пересчитывает координаты (x, y) всех карточек по phaseIndex и orderInPhase,
//    * опираясь на их актуальные width и height после ResizeObserver.
//    */
//   export function applyPhaseAutoLayout(
//     nodes: ProcessNodeCard[],
//     config: Partial<LayoutConfig> = {}
//   ): ProcessNodeCard[] {
//     const cfg = { ...DEFAULT_LAYOUT_CONFIG, ...config };
  
//     // Группируем карточки по phaseIndex
//     const phasesMap = new Map<number, ProcessNodeCard[]>();
//     for (const node of nodes) {
//       const list = phasesMap.get(node.layout.phaseIndex) ?? [];
//       list.push(node);
//       phasesMap.set(node.layout.phaseIndex, list);
//     }
  
//     const sortedPhaseIndices = Array.from(phasesMap.keys()).sort((a, b) => a - b);
  
//     // Вычисляем максимальную высоту среди всех колонок для центрирования параллельных веток
//     const phaseMetrics = new Map<number, { maxWidth: number; totalHeight: number; items: ProcessNodeCard[] }>();
//     let globalMaxColumnHeight = 0;
  
//     for (const phaseIdx of sortedPhaseIndices) {
//       const items = [...(phasesMap.get(phaseIdx) ?? [])].sort(
//         (a, b) => a.layout.orderInPhase - b.layout.orderInPhase
//       );
//       const maxWidth = items.reduce((max, n) => Math.max(max, n.layout.bounds.width), 320);
//       const totalHeight =
//         items.reduce((sum, n) => sum + n.layout.bounds.height, 0) +
//         Math.max(0, items.length - 1) * cfg.verticalCardGap;
  
//       globalMaxColumnHeight = Math.max(globalMaxColumnHeight, totalHeight);
//       phaseMetrics.set(phaseIdx, { maxWidth, totalHeight, items });
//     }
  
//     let currentX = cfg.canvasPaddingX;
//     const positionedNodes: ProcessNodeCard[] = [];
  
//     for (const phaseIdx of sortedPhaseIndices) {
//       const metric = phaseMetrics.get(phaseIdx)!;
//       // Центрируем колонку по вертикали относительно самой высокой фазы
//       let currentY = cfg.canvasPaddingY + Math.max(0, (globalMaxColumnHeight - metric.totalHeight) / 2);
  
//       for (const node of metric.items) {
//         positionedNodes.push({
//           ...node,
//           layout: {
//             ...node.layout,
//             bounds: {
//               ...node.layout.bounds,
//               x: Math.round(currentX),
//               y: Math.round(currentY),
//             },
//           },
//         });
//         currentY += node.layout.bounds.height + cfg.verticalCardGap;
//       }
  
//       currentX += metric.maxWidth + cfg.phaseColumnGap;
//     }
  
//     return positionedNodes;
//   }
  
//   // ============================================================================
//   // 3. ГЕОМЕТРИЯ ПОРТОВ, ПРЕПЯТСТВИЙ И ПОИСК САМОГО ДЛИННОГО СЕГМЕНТА
//   // ============================================================================
  
//   interface ObstacleRect {
//     id: string;
//     left: number;
//     right: number;
//     top: number;
//     bottom: number;
//   }
  
//   function getPortPoint(
//     node: ProcessNodeCard,
//     side: PortSide,
//     portIndex = 0,
//     totalPortsOnSide = 1
//   ): Point {
//     const { x, y, width, height } = node.layout.bounds;
//     // Распределяем несколько стрелок на одной стороне равномерно, чтобы они не слипались
//     const ratio = (portIndex + 1) / (totalPortsOnSide + 1);
  
//     switch (side) {
//       case 'right':
//         return { x: x + width, y: y + height * ratio };
//       case 'left':
//         return { x, y: y + height * ratio };
//       case 'top':
//         return { x: x + width * ratio, y };
//       case 'bottom':
//         return { x: x + width * ratio, y: y + height };
//     }
//   }
  
//   function getPortNormalOffset(point: Point, side: PortSide, pad: number): Point {
//     switch (side) {
//       case 'right':
//         return { x: point.x + pad, y: point.y };
//       case 'left':
//         return { x: point.x - pad, y: point.y };
//       case 'top':
//         return { x: point.x, y: point.y - pad };
//       case 'bottom':
//         return { x: point.x, y: point.y + pad };
//     }
//   }
  
//   function segmentIntersectsRect(p1: Point, p2: Point, rect: ObstacleRect): boolean {
//     const minX = Math.min(p1.x, p2.x);
//     const maxX = Math.max(p1.x, p2.x);
//     const minY = Math.min(p1.y, p2.y);
//     const maxY = Math.max(p1.y, p2.y);
  
//     // Проверка пересечения осевого отрезка с прямоугольником препятствия
//     const overlapX = maxX > rect.left && minX < rect.right;
//     const overlapY = maxY > rect.top && minY < rect.bottom;
//     return overlapX && overlapY;
//   }
  
//   function pathIntersectsAnyObstacle(points: Point[], obstacles: ObstacleRect[]): boolean {
//     for (let i = 0; i < points.length - 1; i++) {
//       for (const obs of obstacles) {
//         if (segmentIntersectsRect(points[i], points[i + 1], obs)) {
//           return true;
//         }
//       }
//     }
//     return false;
//   }
  
//   /** Удаляет лишние коллинеарные точки на одной прямой */
//   function simplifyWaypoints(points: Point[]): Point[] {
//     if (points.length <= 2) return points;
//     const result: Point[] = [points[0]];
  
//     for (let i = 1; i < points.length - 1; i++) {
//       const prev = result[result.length - 1];
//       const curr = points[i];
//       const next = points[i + 1];
  
//       const sameX = Math.abs(prev.x - curr.x) < 0.5 && Math.abs(curr.x - next.x) < 0.5;
//       const sameY = Math.abs(prev.y - curr.y) < 0.5 && Math.abs(curr.y - next.y) < 0.5;
  
//       if (!sameX && !sameY) {
//         result.push(curr);
//       }
//     }
//     result.push(points[points.length - 1]);
//     return result;
//   }
  
//   /** Вычисляет точку размещения бейджа груза на середине самого длинного отрезка */
//   function computeBadgeAnchor(points: Point[]): Point | null {
//     if (points.length < 2) return null;
  
//     let bestSegmentIndex = 0;
//     let maxLength = -1;
  
//     for (let i = 0; i < points.length - 1; i++) {
//       const dx = points[i + 1].x - points[i].x;
//       const dy = points[i + 1].y - points[i].y;
//       const len = Math.hypot(dx, dy);
  
//       // Небольшой приоритет горизонтальным отрезкам, чтобы текст бейджа читался горизонтально
//       const weightedLen = Math.abs(dy) < 1 ? len * 1.15 : len;
//       if (weightedLen > maxLength) {
//         maxLength = weightedLen;
//         bestSegmentIndex = i;
//       }
//     }
  
//     const a = points[bestSegmentIndex];
//     const b = points[bestSegmentIndex + 1];
//     return {
//       x: Math.round((a.x + b.x) / 2),
//       y: Math.round((a.y + b.y) / 2),
//     };
//   }
  
//   // ============================================================================
//   // 4. ГЕНЕРАЦИЯ SVG PATH (ОРТОГОНАЛЬНЫЙ С СКРУГЛЕНИЕМ ИЛИ БЕЗЬЕ)
//   // ============================================================================
  
//   function buildRoundedOrthogonalPath(points: Point[], radius: number): string {
//     if (points.length === 0) return '';
//     if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  
//     let d = `M ${points[0].x} ${points[0].y}`;
  
//     for (let i = 1; i < points.length - 1; i++) {
//       const prev = points[i - 1];
//       const curr = points[i];
//       const next = points[i + 1];
  
//       const v1 = { x: prev.x - curr.x, y: prev.y - curr.y };
//       const v2 = { x: next.x - curr.x, y: next.y - curr.y };
//       const len1 = Math.hypot(v1.x, v1.y);
//       const len2 = Math.hypot(v2.x, v2.y);
  
//       const r = Math.min(radius, len1 / 2, len2 / 2);
//       if (r <= 0.5) {
//         d += ` L ${curr.x} ${curr.y}`;
//         continue;
//       }
  
//       const startArc = {
//         x: curr.x + (v1.x / len1) * r,
//         y: curr.y + (v1.y / len1) * r,
//       };
//       const endArc = {
//         x: curr.x + (v2.x / len2) * r,
//         y: curr.y + (v2.y / len2) * r,
//       };
  
//       d += ` L ${startArc.x} ${startArc.y} Q ${curr.x} ${curr.y} ${endArc.x} ${endArc.y}`;
//     }
  
//     const last = points[points.length - 1];
//     d += ` L ${last.x} ${last.y}`;
//     return d;
//   }
  
//   function buildSmoothBezierAvoidPath(points: Point[]): string {
//     if (points.length < 2) return '';
//     if (points.length === 2) {
//       return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
//     }
  
//     // Строим плавную кривую Безье, проходящую по безаварийным контрольным точкам
//     let d = `M ${points[0].x} ${points[0].y}`;
//     for (let i = 1; i < points.length - 1; i++) {
//       const curr = points[i];
//       const next = points[i + 1];
//       const midX = (curr.x + next.x) / 2;
//       const midY = (curr.y + next.y) / 2;
//       d += ` Q ${curr.x} ${curr.y} ${midX} ${midY}`;
//     }
//     const last = points[points.length - 1];
//     d += ` L ${last.x} ${last.y}`;
//     return d;
//   }
  
//   // ============================================================================
//   // 5. ГЛАВНАЯ ФУНКЦИЯ РОУТИНГА СТРЕЛОК С ОБХОДОМ КАРТОЧЕК
//   // ============================================================================
  
//   export function computeOrthogonalEdges(
//     nodes: ProcessNodeCard[],
//     edges: ProcessEdgeConnection[],
//     config: Partial<LayoutConfig> = {}
//   ): RoutedEdgeResult[] {
//     const cfg = { ...DEFAULT_LAYOUT_CONFIG, ...config };
//     const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  
// // Подсчитываем количество подключений к каждой стороне каждой карточки (для разнесения портов)
// const portUsage = new Map<string, string[]>();
// for (const edge of edges) {
// const srcKey = ${edge.sourceNodeId}:${edge.sourcePort};
// const tgtKey = ${edge.targetNodeId}:${edge.targetPort};
// portUsage.set(srcKey, [...(portUsage.get(srcKey) ?? []), edge.id]);
// portUsage.set(tgtKey, [...(portUsage.get(tgtKey) ?? []), edge.id]);
// }
// // Строим расширенные bounding-box препятствий с учетом routingPaddingPx
// const allObstacles: ObstacleRect[] = nodes.map((n) => {
// const pad = n.layout.routingPaddingPx || 20;
// return {
// id: n.id,
// left: n.layout.bounds.x - pad,
// right: n.layout.bounds.x + n.layout.bounds.width + pad,
// top: n.layout.bounds.y - pad,
// bottom: n.layout.bounds.y + n.layout.bounds.height + pad,
// };
// });
// // Глобальные безопасные коридоры сверху и снизу всей схемы (для возвратов брака и дальних связей)
// const globalTopChannelY = Math.min(...allObstacles.map((o) => o.top)) - 28;
// const globalBottomChannelY = Math.max(...allObstacles.map((o) => o.bottom)) + 28;
// return edges
// .map((edge, edgeIdx): RoutedEdgeResult | null => {
// const sourceNode = nodeMap.get(edge.sourceNodeId);
// const targetNode = nodeMap.get(edge.targetNodeId);
// if (!sourceNode || !targetNode) return null;
// const srcList = portUsage.get(${edge.sourceNodeId}:${edge.sourcePort}) ?? [edge.id];
// const tgtList = portUsage.get(${edge.targetNodeId}:${edge.targetPort}) ?? [edge.id];
// const startPt = getPortPoint(
// sourceNode,
// edge.sourcePort,
// srcList.indexOf(edge.id),
// srcList.length
// );
// const endPt = getPortPoint(
// targetNode,
// edge.targetPort,
// tgtList.indexOf(edge.id),
// tgtList.length
// );
// const srcPad = sourceNode.layout.routingPaddingPx || 20;
// const tgtPad = targetNode.layout.routingPaddingPx || 20;
// const startOut = getPortNormalOffset(startPt, edge.sourcePort, srcPad);
// const endIn = getPortNormalOffset(endPt, edge.targetPort, tgtPad);
// // Исключаем из проверки пересечений сами карточки начала и конца (проверяем только промежуточные)
// const intermediateObstacles = allObstacles.filter(
// (o) => o.id !== sourceNode.id && o.id !== targetNode.id
// );
// let rawWaypoints: Point[] = [];
// // Сценарий А: Ветка возврата на доработку (rework) или обратный поток (справа налево)
// const isBackwardFlow =
// edge.flowType === 'rework' || targetNode.layout.phaseIndex <= sourceNode.layout.phaseIndex;
// if (isBackwardFlow) {
// // Прокладываем магистраль по нижнему или верхнему обходному коридору со смещением для каждой петли
// const laneOffset = (edgeIdx % 4) * 18;
// const channelY =
// edge.sourcePort === 'top'
// ? globalTopChannelY - laneOffset
// : globalBottomChannelY + laneOffset;
// rawWaypoints = [
// startPt,
// startOut,
// { x: startOut.x, y: channelY },
// { x: endIn.x, y: channelY },
// endIn,
// endPt,
// ];
// } else {
// // Сценарий Б: Прямой поток слева направо (Z-образный коридор между фазами)
// const midX = Math.round((startOut.x + endIn.x) / 2);
// const candidateZ: Point[] = [
// startPt,
// startOut,
// { x: midX, y: startOut.y },
// { x: midX, y: endIn.y },
// endIn,
// endPt,
// ];
// if (!pathIntersectsAnyObstacle(candidateZ, intermediateObstacles)) {
// rawWaypoints = candidateZ;
// } else {
// // Если на пути оказалась карточка промежуточной фазы — обходим по верхнему или нижнему коридору
// const blockingObstacles = intermediateObstacles.filter((obs) =>
// segmentIntersectsRect(startOut, endIn, obs)
// );
// const minTop = Math.min(...blockingObstacles.map((o) => o.top)) - 24;
// const maxBottom = Math.max(...blockingObstacles.map((o) => o.bottom)) + 24;
// const avgY = (startOut.y + endIn.y) / 2;
// const bypassY =
// Math.abs(avgY - minTop) < Math.abs(avgY - maxBottom) ? minTop : maxBottom;
// rawWaypoints = [
// startPt,
// startOut,
// { x: startOut.x, y: bypassY },
// { x: endIn.x, y: bypassY },
// endIn,
// endPt,
// ];
// }
// }
// const waypoints = simplifyWaypoints(rawWaypoints);
// const svgPathD =
// edge.routingMode === 'bezier_avoid'
// ? buildSmoothBezierAvoidPath(waypoints)
// : buildRoundedOrthogonalPath(waypoints, cfg.cornerRadius);
// return {
// edgeId: edge.id,
// flowType: edge.flowType,
// svgPathD,
// waypoints,
// badgePosition: edge.cargoBadge ? computeBadgeAnchor(waypoints) : null,
// cargoBadge: edge.cargoBadge,
// };
// })
// .filter((item): item is RoutedEdgeResult => item !== null);
// }  