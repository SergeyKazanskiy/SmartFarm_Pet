
// // Особенности реализации

// // 1. Без внешних зависимостей (Zero-dependency YAML serializer) — модуль сам экранирует строки со спецсимволами (:, #, кириллица с кавычками) и форматирует компактные inline-объекты ({ x: 40, y: 20, scale: 1, flipX: false }), чтобы сгенерированный файл выглядел точно так же, как написанный вручную шаблон.
// // 2. Сохранение исходного контекста шаблона — принимает исходный объект baseTemplate (метаданные, enterprise_profile_schema, capacity_model, parallel_subprocesses) и перезаписывает в нём только визуальную часть (ui_position, phase_index, order_in_phase, infographic_scene, edges), отредактированную в CardSceneInspector.tsx.
// // 3. Готовая утилита скачивания в браузере — включает функцию downloadYamlFile, которая сразу формирует Blob с кодировкой UTF-8 для кнопки «Экспорт YAML» в интерфейсе.

// import {
//     ProcessNodeCard,
//     ProcessEdgeConnection,
//     CardSvgLayerItem,
//   } from '@/types/mimic-diagram';
  
//   // ============================================================================
//   // 1. ТИПЫ ИСХОДНОГО YAML-ШАБЛОНА (ДЛЯ СОХРАНЕНИЯ МЕТАДАННЫХ И ФОРМУЛ)
//   // ============================================================================
  
//   export interface TechProcessTemplateMeta {
//     template_id: string;
//     name: string;
//     industry: string;
//     version: string;
//   }
  
//   export interface BaseTechProcessTemplate {
//     meta: TechProcessTemplateMeta;
//     applicable_standards?: Array<{ code: string; scope: string }>;
//     enterprise_profile_schema?: Array<Record<string, unknown>>;
//     capacity_model?: Record<string, unknown>;
//     parallel_subprocesses?: Array<Record<string, unknown>>;
//     /** Исходные узлы для сохранения привязок operations_ref и документов */
//     rawNodesById?: Record<
//       string,
//       {
//         zone_type?: string;
//         icon?: string;
//         client_visible?: boolean;
//         client_label?: string;
//         operations_ref?: string[];
//         required_docs_in?: string[];
//         produced_docs_out?: string[];
//         gate_rule?: string;
//         parallel_links?: Array<{ subprocess_ref: string; note?: string }>;
//       }
//     >;
//   }
  
//   // ============================================================================
//   // 2. УТИЛИТЫ ЭКРАНИРОВАНИЯ И ФОРМАТИРОВАНИЯ YAML
//   // ============================================================================
  
//   function formatYamlScalar(value: unknown): string {
//     if (value === null || value === undefined) return 'null';
//     if (typeof value === 'number' || typeof value === 'boolean') {
//       return String(value);
//     }
//     const str = String(value);
//     // Экранируем в двойные кавычки для безопасного парсинга кириллицы, oklch(...) и двоеточий
//     const escaped = str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
//     return `"${escaped}"`;
//   }
  
//   function formatInlineStringArray(items?: string[]): string {
//     if (!items || items.length === 0) return '[]';
//     return `[${items.map((item) => formatYamlScalar(item)).join(', ')}]`;
//   }
  
//   function serializeSvgLayer(layer: CardSvgLayerItem, indent: string): string[] {
//     const lines: string[] = [];
//     const t = layer.transform;
  
//     lines.push(`${indent}- layerId: ${formatYamlScalar(layer.layerId)}`);
//     lines.push(`${indent}  shapeId: ${formatYamlScalar(layer.shapeId)}`);
//     lines.push(`${indent}  kind: ${formatYamlScalar(layer.kind)}`);
  
//     // Компактная запись трансформации в одну строку
//     const transformParts = [
//       `x: ${Math.round(t.x)}`,
//       `y: ${Math.round(t.y)}`,
//       `scale: ${Number(t.scale.toFixed(2))}`,
//       `flipX: ${Boolean(t.flipX)}`,
//     ];
//     if (t.flipY) transformParts.push(`flipY: true`);
//     if (t.rotateDeg && t.rotateDeg !== 0) {
//       transformParts.push(`rotateDeg: ${Math.round(t.rotateDeg)}`);
//     }
//     lines.push(`${indent}  transform: { ${transformParts.join(', ')} }`);
  
//     // Цвета слоя в формате oklch
//     if (layer.colors) {
//       const colorParts: string[] = [];
//       if (layer.colors.primary) {
//         colorParts.push(`primary: ${formatYamlScalar(layer.colors.primary)}`);
//       }
//       if (layer.colors.secondary) {
//         colorParts.push(`secondary: ${formatYamlScalar(layer.colors.secondary)}`);
//       }
//       if (layer.colors.stroke) {
//         colorParts.push(`stroke: ${formatYamlScalar(layer.colors.stroke)}`);
//       }
//       if (layer.colors.opacity !== undefined && layer.colors.opacity !== 1) {
//         colorParts.push(`opacity: ${layer.colors.opacity}`);
//       }
//       if (colorParts.length > 0) {
//         lines.push(`${indent}  colors: { ${colorParts.join(', ')} }`);
//       }
//     }
  
//     lines.push(`${indent}  zIndex: ${layer.zIndex}`);
  
//     if (layer.tooltip) {
//       lines.push(`${indent}  tooltip: ${formatYamlScalar(layer.tooltip)}`);
//     }
  
//     return lines;
//   }
  
//   /** Универсальный рекурсивный сериализатор для сохранения произвольных секций шаблона */
//   function serializeGenericYamlBlock(
//     data: unknown,
//     indentLevel = 0
//   ): string[] {
//     const pad = '  '.repeat(indentLevel);
  
//     if (Array.isArray(data)) {
//       const out: string[] = [];
//       for (const item of data) {
//         if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
//           const entries = Object.entries(item as Record<string, unknown>);
//           if (entries.length === 0) {
//             out.push(`${pad}- {}`);
//             continue;
//           }
//           const [firstKey, firstVal] = entries[0];
//           if (
//             firstVal === null ||
//             typeof firstVal !== 'object'
//           ) {
//             out.push(`${pad}- ${firstKey}: ${formatYamlScalar(firstVal)}`);
//           } else {
//             out.push(`${pad}- ${firstKey}:`);
//             out.push(...serializeGenericYamlBlock(firstVal, indentLevel + 2));
//           }
//           for (let i = 1; i < entries.length; i++) {
//             const [k, v] = entries[i];
//             if (v === null || typeof v !== 'object') {
//               out.push(`${pad}  ${k}: ${formatYamlScalar(v)}`);
//             } else if (Array.isArray(v) && v.every((x) => typeof x !== 'object')) {
//               out.push(`${pad}  ${k}: ${formatInlineStringArray(v as string[])}`);
//             } else {
//               out.push(`${pad}  ${k}:`);
//               out.push(...serializeGenericYamlBlock(v, indentLevel + 2));
//             }
//           }
//         } else {
//           out.push(`${pad}- ${formatYamlScalar(item)}`);
//         }
//       }
//       return out;
//     }
  
//     if (data !== null && typeof data === 'object') {
//       const out: string[] = [];
//       for (const [key, val] of Object.entries(data as Record<string, unknown>)) {
//         if (val === undefined) continue;
//         if (val === null || typeof val !== 'object') {
//           out.push(`${pad}${key}: ${formatYamlScalar(val)}`);
//         } else if (Array.isArray(val) && val.every((x) => typeof x !== 'object')) {
//           out.push(`${pad}${key}: ${formatInlineStringArray(val as string[])}`);
//         } else {
//           out.push(`${pad}${key}:`);
//           out.push(...serializeGenericYamlBlock(val, indentLevel + 1));
//         }
//       }
//       return out;
//     }
  
//     return [`${pad}${formatYamlScalar(data)}`];
//   }
  
//   // ============================================================================
//   // 3. ГЛАВНАЯ ФУНКЦИЯ СЕРИАЛИЗАЦИИ КАРТОЧЕК И СТРЕЛОК В YAML
//   // ============================================================================
  
//   export function serializeCardsToYaml(
//     cards: ProcessNodeCard[],
//     edges: ProcessEdgeConnection[],
//     baseTemplate?: BaseTechProcessTemplate
//   ): string {
//     const lines: string[] = [
//       '# ============================================================================',
//       '# Сгенерировано визуальным редактором мнемосхем (CardSceneInspector)',
//       `# Дата экспорта: ${new Date().toISOString()}`,
//       '# ============================================================================',
//       '',
//     ];
  
//     // 1. Метаданные шаблона
//     const meta: TechProcessTemplateMeta = baseTemplate?.meta ?? {
//       template_id: 'TPL-CUSTOM-PROCESS-01',
//       name: 'Пользовательский технологический процесс',
//       industry: 'manufacturing',
//       version: '1.0',
//     };
  
//     lines.push('meta:');
//     lines.push(`  template_id: ${formatYamlScalar(meta.template_id)}`);
//     lines.push(`  name: ${formatYamlScalar(meta.name)}`);
//     lines.push(`  industry: ${formatYamlScalar(meta.industry)}`);
//     lines.push(`  version: ${formatYamlScalar(meta.version)}`);
  
//     if (baseTemplate?.applicable_standards?.length) {
//       lines.push('  applicable_standards:');
//       lines.push(...serializeGenericYamlBlock(baseTemplate.applicable_standards, 2));
//     }
//     lines.push('');
  
//     // 2. Сохраняем схему параметров предприятия, модель мощности и подпроцессы (если были)
//     if (baseTemplate?.enterprise_profile_schema?.length) {
//       lines.push('enterprise_profile_schema:');
//       lines.push(...serializeGenericYamlBlock(baseTemplate.enterprise_profile_schema, 1));
//       lines.push('');
//     }
  
//     if (baseTemplate?.capacity_model) {
//       lines.push('capacity_model:');
//       lines.push(...serializeGenericYamlBlock(baseTemplate.capacity_model, 1));
//       lines.push('');
//     }
  
//     if (baseTemplate?.parallel_subprocesses?.length) {
//       lines.push('parallel_subprocesses:');
//       lines.push(...serializeGenericYamlBlock(baseTemplate.parallel_subprocesses, 1));
//       lines.push('');
//     }
  
//     // 3. Сериализация актуальных карточек (nodes) с обновленной SVG-сценой
//     lines.push('nodes:');
  
//     // Сортируем узлы по фазе и порядку внутри фазы для читаемости YAML
//     const sortedCards = [...cards].sort((a, b) => {
//       if (a.layout.phaseIndex !== b.layout.phaseIndex) {
//         return a.layout.phaseIndex - b.layout.phaseIndex;
//       }
//       return a.layout.orderInPhase - b.layout.orderInPhase;
//     });
  
//     for (const card of sortedCards) {
//       const rawMeta = baseTemplate?.rawNodesById?.[card.id];
//       const { x, y } = card.layout.bounds;
  
//       lines.push(`  - node_id: ${formatYamlScalar(card.id)}`);
//       lines.push(`    code: ${formatYamlScalar(card.stageCode)}`);
//       lines.push(`    title: ${formatYamlScalar(card.title)}`);
//       if (card.subtitle) {
//         lines.push(`    subtitle: ${formatYamlScalar(card.subtitle)}`);
//       }
//       lines.push(`    zone_type: ${formatYamlScalar(rawMeta?.zone_type ?? 'clean_workshop')}`);
//       lines.push(`    ui_position: { x: ${Math.round(x)}, y: ${Math.round(y)} }`);
//       lines.push(`    phase_index: ${card.layout.phaseIndex}`);
//       lines.push(`    order_in_phase: ${card.layout.orderInPhase}`);
//       lines.push(`    icon: ${formatYamlScalar(rawMeta?.icon ?? 'Settings')}`);
//       lines.push(`    client_visible: ${rawMeta?.client_visible ?? true}`);
//       if (rawMeta?.client_label) {
//         lines.push(`    client_label: ${formatYamlScalar(rawMeta.client_label)}`);
//       }
  
//       // Ссылки на операции из карточки или из исходного шаблона
//       const opsRef =
//         rawMeta?.operations_ref ??
//         card.operations.items.map((op) => op.operationId);
//       lines.push(`    operations_ref: ${formatInlineStringArray(opsRef)}`);
  
//       // Входные/выходные документы
//       const docsIn =
//         rawMeta?.required_docs_in ??
//         card.documents.items.map((d) => d.code);
//       if (docsIn.length > 0) {

        
//         lines.push(    required_docs_in: ${formatInlineStringArray(docsIn)});
// }
// if (rawMeta?.produced_docs_out?.length) {
// lines.push(    produced_docs_out: ${formatInlineStringArray(rawMeta.produced_docs_out)});
// }
// if (rawMeta?.gate_rule) {
// lines.push(    gate_rule: ${formatYamlScalar(rawMeta.gate_rule)});
// }
// if (rawMeta?.parallel_links?.length) {
// lines.push('    parallel_links:');
// lines.push(...serializeGenericYamlBlock(rawMeta.parallel_links, 3));
// }
// // Актуальная векторная сцена после редактирования в CardSceneInspector
// lines.push('    infographic_scene:');
// lines.push(      canvasHeight: ${card.infographicScene.canvasHeight});
// lines.push(      viewBox: ${formatYamlScalar(card.infographicScene.viewBox)});
// const sortedLayers = [...card.infographicScene.layers].sort(
// (a, b) => a.zIndex - b.zIndex
// );
// if (sortedLayers.length === 0) {
// lines.push('      layers: []');
// } else {
// lines.push('      layers:');
// for (const layer of sortedLayers) {
// lines.push(...serializeSvgLayer(layer, '        '));
// }
// }
// lines.push('');
// }
// // 4. Сериализация связей (edges) и подписей грузов
// lines.push('edges:');
// if (edges.length === 0) {
// lines.push('  []');
// } else {
// for (const edge of edges) {
// const parts = [
// from: ${formatYamlScalar(edge.sourceNodeId)},
// to: ${formatYamlScalar(edge.targetNodeId)},
// flow_type: ${formatYamlScalar(edge.flowType)},
// ];
// if (edge.cargoBadge?.label) {
// parts.push(label: ${formatYamlScalar(edge.cargoBadge.label)});
// }
// lines.push(  - { ${parts.join(', ')} });
// }
// }
// return lines.join('\n') + '\n';
// }
// // ============================================================================
// // 4. БРАУЗЕРНЫЙ ХЕЛПЕР ДЛЯ СКАЧИВАНИЯ ФАЙЛА ИЗ ИНСПЕКТОРА
// // ============================================================================
// export function downloadYamlTemplate(
// yamlContent: string,
// filename = 'tech_process_template.yml'
// ): void {
// const blob = new Blob([yamlContent], { type: 'text/yaml;charset=utf-8' });
// const url = URL.createObjectURL(blob);
// const link = document.createElement('a');
// link.href = url;
// link.download = filename;
// document.body.appendChild(link);
// link.click();
// document.body.removeChild(link);
// URL.revokeObjectURL(url);
// }

// ### Пример подключения кнопки «Сохранить / Скачать YAML» в тулбаре редактора

// ```tsx
// import { Download, Save } from 'lucide-react';
// import {
//   serializeCardsToYaml,
//   downloadYamlTemplate,
// } from '@/lib/mimic/serializeCardsToYaml';

// // Внутри компонента редактора мнемосхемы:
// const handleExportYaml = () => {
//   const yamlText = serializeCardsToYaml(nodes, edges, baseTemplate);
//   downloadYamlTemplate(yamlText, `${baseTemplate.meta.template_id.toLowerCase()}.yml`);
// };

// const handleSaveToDatabase = async () => {
//   const yamlText = serializeCardsToYaml(nodes, edges, baseTemplate);
//   await fetch(`/api/templates/${baseTemplate.meta.template_id}`, {
//     method: 'PUT',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ yamlContent: yamlText, nodes, edges }),
//   });
// };