// import React from 'react';

// export interface SvgShapeColors {
//   primary: string;
//   secondary: string;
//   stroke: string;
// }

// export interface SvgShapeDefinition {
//   id: string;
//   label: string;
//   category: 'machine' | 'rack' | 'workbench' | 'avatar_illustration' | 'prop';
//   viewBox: string;
//   width: number;
//   height: number;
//   render: (colors: SvgShapeColors) => React.ReactNode;
// }

// export const SVG_SHAPES_LIBRARY: Record<string, SvgShapeDefinition> = {
//   // ==========================================================================
//   // 1. СТАНКИ И ОБОРУДОВАНИЕ (machine)
//   // ==========================================================================
//   'machine-busbar-bender-120': {
//     id: 'machine-busbar-bender-120',
//     label: 'Гидравлический шиногиб',
//     category: 'machine',
//     viewBox: '0 0 80 80',
//     width: 80,
//     height: 80,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
//         <rect x="8" y="42" width="64" height="30" rx="3" fill={primary} />
//         <rect x="14" y="48" width="24" height="18" rx="1" fill="oklch(0.18 0.02 250)" />
//         <path d="M44 42 V20 H66 V42 Z" fill={primary} />
//         <path d="M22 30 H74 V34 H22 Z" fill={secondary} />
//       </g>
//     ),
//   },

//   'machine-drill-press': {
//     id: 'machine-drill-press',
//     label: 'Сверлильный станок',
//     category: 'machine',
//     viewBox: '0 0 70 90',
//     width: 70,
//     height: 90,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <rect x="12" y="76" width="46" height="8" rx="2" fill={primary} />
//         <rect x="22" y="16" width="6" height="60" fill={secondary} />
//         <rect x="18" y="8" width="36" height="18" rx="3" fill={primary} />
//         <path d="M44 26 V44 M41 44 H47" stroke={secondary} strokeWidth="2.5" />
//         <rect x="16" y="54" width="32" height="5" rx="1" fill={secondary} />
//       </g>
//     ),
//   },

//   'machine-miter-saw': {
//     id: 'machine-miter-saw',
//     label: 'Торцовочная / ленточная пила',
//     category: 'machine',
//     viewBox: '0 0 85 75',
//     width: 85,
//     height: 75,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5" strokeLinejoin="round">
//         <rect x="8" y="56" width="69" height="10" rx="2" fill={primary} />
//         <path d="M16 56 L36 20 H64 L54 56 Z" fill={primary} />
//         <circle cx="48" cy="36" r="14" fill={secondary} />
//         <circle cx="48" cy="36" r="4" fill={primary} />
//       </g>
//     ),
//   },

//   'machine-pipe-bender': {
//     id: 'machine-pipe-bender',
//     label: 'Профилегиб (вальцы)',
//     category: 'machine',
//     viewBox: '0 0 90 80',
//     width: 90,
//     height: 80,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M14 72 L24 36 H66 L76 72 Z" fill={primary} />
//         <circle cx="30" cy="36" r="7" fill={secondary} />
//         <circle cx="60" cy="36" r="7" fill={secondary} />
//         <circle cx="45" cy="24" r="8" fill={secondary} />
//         {/* Изогнутая труба/дуга */}
//         <path d="M10 44 Q45 14 80 44" fill="none" stroke={secondary} strokeWidth="3" />
//       </g>
//     ),
//   },

//   'machine-label-printer': {
//     id: 'machine-label-printer',
//     label: 'Принтер маркировки и бирок',
//     category: 'machine',
//     viewBox: '0 0 75 65',
//     width: 75,
//     height: 65,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <rect x="10" y="24" width="55" height="32" rx="4" fill={primary} />
//         <rect x="18" y="10" width="39" height="14" rx="2" fill={secondary} />
//         <rect x="18" y="34" width="24" height="10" rx="1" fill="oklch(0.18 0.02 250)" />
//         {/* Выходящая лента маркировки */}
//         <path d="M22 56 V62 H53 V56" fill={secondary} />
//       </g>
//     ),
//   },

//   'machine-qc-tester': {
//     id: 'machine-qc-tester',
//     label: 'Стенд прозвонки и ОТК',
//     category: 'machine',
//     viewBox: '0 0 80 75',
//     width: 80,
//     height: 75,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <rect x="12" y="14" width="56" height="48" rx="4" fill={primary} />
//         <rect x="20" y="22" width="40" height="20" rx="2" fill="oklch(0.18 0.03 160)" />
//         {/* Осциллограмма / сигнал нормы */}
//         <polyline
//           points="23,32 30,32 34,25 39,39 43,32 57,32"
//           fill="none"
//           stroke={secondary}
//           strokeWidth="2"
//         />
//         <circle cx="26" cy="52" r="4" fill={secondary} />
//         <circle cx="40" cy="52" r="4" fill={secondary} />
//         <circle cx="54" cy="52" r="4" fill="oklch(0.65 0.2 25)" />
//       </g>
//     ),
//   },

//   // ==========================================================================
//   // 2. СТЕЛЛАЖИ И ХРАНЕНИЕ (rack)
//   // ==========================================================================
//   'rack-pallet-3tier': {
//     id: 'rack-pallet-3tier',
//     label: 'Паллетный стеллаж (3 яруса)',
//     category: 'rack',
//     viewBox: '0 0 85 90',
//     width: 85,
//     height: 90,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M10 8 V84 M75 8 V84 M8 32 H77 M8 58 H77 M8 82 H77" stroke={primary} strokeWidth="2.5" />
//         <rect x="15" y="14" width="24" height="16" rx="1" fill={secondary} />
//         <rect x="44" y="14" width="26" height="16" rx="1" fill={secondary} />
//         <rect x="15" y="40" width="55" height="16" rx="1" fill={secondary} />
//         <rect x="15" y="64" width="32" height="16" rx="1" fill={secondary} />
//       </g>
//     ),
//   },

//   'rack-kitting-trolley': {
//     id: 'rack-kitting-trolley',
//     label: 'Тележка-стеллаж с лотками',
//     category: 'rack',
//     viewBox: '0 0 80 85',
//     width: 80,
//     height: 85,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M12 10 V74 M68 10 V74 M10 26 H70 M10 48 H70 M10 70 H70" stroke={primary} strokeWidth="2.5" />
//         <circle cx="18" cy="78" r="4" fill={primary} />
//         <circle cx="62" cy="78" r="4" fill={primary} />
//         <rect x="16" y="14" width="22" height="11" rx="1.5" fill={secondary} />
//         <rect x="42" y="14" width="22" height="11" rx="1.5" fill={secondary} />
//         <rect x="16" y="36" width="48" height="11" rx="1.5" fill={secondary} />
//         <rect x="16" y="58" width="30" height="11" rx="1.5" fill={secondary} />
//       </g>
//     ),
//   },

//   'rack-cantilever-metal': {
//     id: 'rack-cantilever-metal',
//     label: 'Консольный стеллаж (металл/шины)',
//     category: 'rack',
//     viewBox: '0 0 90 85',
//     width: 90,
//     height: 85,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M24 10 V78 M66 10 V78 M12 78 H78" stroke={primary} strokeWidth="3" />
//         <path d="M12 28 H78 M12 52 H78" stroke={primary} strokeWidth="2" />
//         {/* Хлысты шин / профиля */}
//         <rect x="8" y="22" width="74" height="5" rx="1" fill={secondary} />
//         <rect x="8" y="46" width="74" height="5" rx="1" fill={secondary} />
//       </g>
//     ),
//   },

//   // ==========================================================================
//   // 3. ВЕРСТАКИ И РАБОЧИЕ МЕСТА (workbench)
//   // ==========================================================================
//   'workbench-tilted-panel': {
//     id: 'workbench-tilted-panel',
//     label: 'Поворотный сборочный стол',
//     category: 'workbench',
//     viewBox: '0 0 95 80',
//     width: 95,
//     height: 80,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M14 54 L80 54 M20 54 V74 M74 54 V74" stroke={primary} strokeWidth="2.5" />
//         <polygon points="22,52 38,14 76,14 60,52" fill={secondary} />
//         <line x1="34" y1="24" x2="68" y2="24" stroke={primary} strokeWidth="2" />
//         <line x1="29" y1="36" x2="63" y2="36" stroke={primary} strokeWidth="2" />
//       </g>
//     ),
//   },

//   'workbench-office-pc': {
//     id: 'workbench-office-pc',
//     label: 'Рабочее место инженера (CAD)',
//     category: 'workbench',
//     viewBox: '0 0 90 80',
//     width: 90,
//     height: 80,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M10 52 H80 M16 52 V74 M74 52 V74" stroke={primary} strokeWidth="2.5" />
//         <rect x="24" y="20" width="42" height="26" rx="2" fill={primary} />
//         <rect x="28" y="24" width="34" height="18" fill={secondary} fillOpacity="0.4" />
//         <path d="M40 46 L36 52 H54 L50 46 Z" fill={primary} />
//       </g>
//     ),
//   },

//   // ==========================================================================
//   // 4. АВАТАРЫ СПЕЦИАЛИСТОВ (avatar_illustration)
//   // ==========================================================================
//   'avatar-engineer-pc': {
//     id: 'avatar-engineer-pc',
//     label: 'Инженер-технолог',
//     category: 'avatar_illustration',
//     viewBox: '0 0 65 85',
//     width: 65,
//     height: 85,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M16 80 V52 C16 44 48 44 48 52 V80 Z" fill={primary} />
//         <path d="M27 46 L32 58 L37 46" fill={secondary} />
//         <circle cx="32" cy="28" r="11" fill="oklch(0.82 0.06 65)" />
//         {/* Очки */}
//         <rect x="23" y="25" width="7" height="5" rx="1" fill="none" stroke={secondary} strokeWidth="1.5" />
//         <rect x="34" y="25" width="7" height="5" rx="1" fill="none" stroke={secondary} strokeWidth="1.5" />
//       </g>
//     ),
//   },

//   'avatar-fitter-shield': {
//     id: 'avatar-fitter-shield',
//     label: 'Слесарь-заготовщик',
//     category: 'avatar_illustration',
//     viewBox: '0 0 65 85',
//     width: 65,
//     height: 85,
//     render: ({ primary, secondary, stroke }) => (
//       <g stroke={stroke} strokeWidth="1.5">
//         <path d="M16 80 V52 C16 44 48 44 48 52 V80 Z" fill={primary} />
//         <circle cx="32" cy="28" r="11" fill="oklch(0.82 0.06 65)" />
//         <path d="M20 22 C20 13 44 13 44 22 Z" fill={secondary} />
//         ),
// },
// 'avatar-electrician-crimper': {
// id: 'avatar-electrician-crimper',
// label: 'Электромонтажник',
// category: 'avatar_illustration',
// viewBox: '0 0 65 85',
// width: 65,
// height: 85,
// render: ({ primary, secondary, stroke }) => (





// ),
// },
// // ==========================================================================
// // 5. ТРАНСПОРТ И ТАРА (prop)
// // ==========================================================================
// 'prop-pallet-jack': {
// id: 'prop-pallet-jack',
// label: 'Гидравлическая тележка (рохля)',
// category: 'prop',
// viewBox: '0 0 85 75',
// width: 85,
// height: 75,
// render: ({ primary, secondary, stroke }) => (

// {/* Вилы и гидроузел /}





// {/ Груз / шкаф на поддоне */}


// ),
// },
// 'prop-packed-cabinet': {
// id: 'prop-packed-cabinet',
// label: 'Упакованный шкаф на поддоне',
// category: 'prop',
// viewBox: '0 0 70 90',
// width: 70,
// height: 90,
// render: ({ primary, secondary, stroke }) => (

// {/* Деревянный поддон /}

// {/ Корпус шкафа /}


// {/ Знак молнии / ОТК */}


// ),
// },
// };
// /** Удобный массив для рендера палитры фигур в редакторе сцен */
// export const SVG_SHAPES_LIST = Object.values(SVG_SHAPES_LIBRARY);

// ### Как подключить в `ProcessInfographicCard.tsx`
// Замените локальную заглушку `SVG_SHAPES_LIBRARY` в файле `ProcessInfographicCard.tsx` на импорт:
// ```typescript
// import { SVG_SHAPES_LIBRARY } from '@/lib/mimic/svgShapesLibrary';
