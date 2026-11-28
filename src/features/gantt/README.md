# Gantt: этапы оплаты и стадии — данные, типы, стор

Готовый кусок для React + Zustand + Tailwind: та же модель, что в HTML-макете
(8 этапов оплаты, 8 линий жизненного цикла, 31 полоса, 43 пересечения с работами).

## Состав

```
src/features/gantt/
├── data/elevator-gantt.data.json     # снимок модели: этапы, линии, полосы, пересечения
└── model/
    ├── gantt.types.ts                # типы данных, стора, действий и пропсов компонента
    ├── gantt.constants.ts            # подписи и тон индикаторов готовности/оплаты, лимиты масштаба
    ├── gantt.selectors.ts            # чистые функции раскладки: полосы этапов, нарезка, KPI
    ├── gantt.store.ts                # create<GanttStore>() + useGanttData / useGanttUi
    └── gantt.actions.ts              # объект действий (вся логика записи)
```

## Подключение

```tsx
'use client';
import { useEffect, useMemo } from 'react';
import payload from '@/features/gantt/data/elevator-gantt.data.json';
import { ganttActions } from '@/features/gantt/model/gantt.actions';
import { useGanttData, useGanttUi } from '@/features/gantt/model/gantt.store';
import {
  getPaymentProgress, getRows, getSegmentsByTrack, getStageBands,
} from '@/features/gantt/model/gantt.selectors';
import type { GanttPayload } from '@/features/gantt/model/gantt.types';

export function GanttPanel() {
  const data = useGanttData();
  const ui = useGanttUi();

  useEffect(() => {
    if (data.gantt_loadStatus === 'idle') {
      ganttActions.hydrate(payload as unknown as GanttPayload);
    }
  }, [data.gantt_loadStatus]);

  const meta = data.gantt_meta;
  const totalWeeks = meta?.totalWeeks ?? 60;

  const bands = useMemo(() => getStageBands(data.gantt_stages, totalWeeks), [data.gantt_stages, totalWeeks]);
  const rows = useMemo(
    () => getRows(data.gantt_lifecycles, data.gantt_tracks, ui.gantt_hiddenLifecycleIds, ui.gantt_showPrep),
    [data.gantt_lifecycles, data.gantt_tracks, ui.gantt_hiddenLifecycleIds, ui.gantt_showPrep],
  );
  const segments = useMemo(
    () => getSegmentsByTrack(data.gantt_tracks, bands, totalWeeks),
    [data.gantt_tracks, bands, totalWeeks],
  );
  const progress = useMemo(() => getPaymentProgress(data.gantt_stages), [data.gantt_stages]);

  if (!meta) return <div className="p-6 text-sm text-neutral-500">График не загружен</div>;

  return (
    <GanttChartView
      meta={meta}
      bands={bands}
      rows={rows}
      segmentsByTrack={segments}
      weekWidth={ui.gantt_weekWidth}
      showPrep={ui.gantt_showPrep}
      selectedStageId={ui.gantt_selectedStageId}
      onSelectStage={ganttActions.toggleStage}
      onSelectTrack={ganttActions.selectTrack}
      getCell={(stageId, lifecycleId) => data.gantt_cells[`${stageId}:${lifecycleId}`] ?? null}
    >
      {/* правый блок: progress.paidPct, progress.readinessPct */}
    </GanttChartView>
  );
}
```

Данные можно не импортировать в бандл, а отдать с сервера:

```ts
await ganttActions.load(() => fetch('/api/gantt').then((r) => r.json()));
```

## Время: почему нужен getStageBands()

В матрице этапы записаны включительно и делят пограничную неделю: 1–7, 7–24, 24–38.
Если считать `width = weekEnd - weekStart + 1`, полосы наедут друг на друга на неделю.
`getStageBands()` разводит их по старту следующего этапа:

```
этап 1: недели 1–7  → колонки 0…5   (6 недель)
этап 2: недели 7–24 → колонки 6…22  (17 недель)
этап 8: недели 58–60 → колонки 57…59 (3 недели)
```

Полосы работ заданы как `weekStart` + `durationWeeks`, поэтому их ширина считается
однозначно. `getTrackSegments()` режет полосу по границам этапов — каждая часть
получает свой `stageId` и, через `getCell()`, свой набор работ, ролей и документов
для подсказки.

## Готовность и оплата

Добавлены в каждый этап двумя независимыми блоками:

```ts
readiness: { percent, status, blockingIssues, checkedAtWeek }
payment:   { status, percentPaid, paidAtWeek, documentRef }
```

- **Готовность** — `not_started | in_progress | ready_for_acceptance | accepted | blocked`.
  Это состояние приёмки, а не прогресс чек-листа: личные отметки исполнителя не меняют
  `readiness` и не заменяют акт.
- **Оплата** — `unpaid | invoiced | paid | withheld` + `percentPaid` (доля от веса этапа).
  Статус `invoiced` — акт подписан, деньги в пути; `withheld` — удержание по замечаниям.
- **KPI** — `getPaymentProgress(stages)` возвращает взвешенные по весам `paidPct`,
  `invoicedPct`, `readinessPct` и счётчики. В демо-данных оплачено 15 % (этапы 1–2),
  по этапу 3 выставлен счёт, этап 4 в работе на 62 %.
- Визуально удобно парой: тонкая полоска готовности внутри полосы этапа + точка/пилюля
  оплаты рядом с подписью процента. Подписи и тон уже есть в `GANTT_READINESS_META`.

> В JSON стоит `meta.statusModel: 'demo'`. Статусы проставлены, чтобы компонент было видно;
> после подключения актов и ERP поменяйте на `'contract'` и заполняйте из источника.

## API стора

Данные (подписка `useGanttData()`):

| Поле | Что внутри |
|---|---|
| `gantt_meta` | заголовок, `totalWeeks`, дисклеймер, легенда отметок |
| `gantt_stages` | 8 этапов: недели, вес, накопительный %, готовность, оплата |
| `gantt_lifecycles` / `gantt_tracks` | 8 линий и 31 полоса |
| `gantt_cells` | пересечения `E4:M`: отметка + работы с документами и ролями |
| `gantt_loadStatus` / `gantt_loadError` | `idle / loading / ready / error` |

Интерфейс (подписка `useGanttUi()`):

| Поле | Смысл |
|---|---|
| `gantt_selectedStageId`, `gantt_selectedTrackId` | выделение, взаимоисключающее |
| `gantt_detailOpen` | открыта ли панель деталей |
| `gantt_weekWidth` | px на неделю, 12–32 |
| `gantt_showPrep`, `gantt_hiddenLifecycleIds` | фильтры строк |
| `gantt_viewMode` | `chart` или `table` |

Действия (`ganttActions`): `hydrate`, `load`, `selectStage`, `toggleStage`, `selectTrack`,
`clearSelection`, `setWeekWidth`, `zoomIn`, `zoomOut`, `togglePrep`, `toggleLifecycle`,
`showAllLifecycles`, `setViewMode`, `updateStageReadiness`, `setStagePayment`, `resetModel`.

`resetModel()` возвращает снимок из `gantt_seed` — удобно после демонстрации заказчику.

## Соглашения

- Все поля стора с доменным префиксом `gantt_`, действия — в отдельном объекте, не в компоненте.
- Компонент презентационный: данные и колбэки только через пропсы, запросов внутри нет.
  Контракт — `GanttChartViewProps` в `gantt.types.ts`.
- Наведение и подсветку строк держите в локальном `useState` компонента: стор не должен
  перерисовывать график на каждое движение мыши. Подсказки при этом достаточно сделать
  на CSS, как в HTML-макете.
- Цвета линий лежат в данных (`lifecycles[].color`) — при переносе в тему замените на
  `var(--gantt-life-a)` и т.п.

## Что можно добавить дальше

1. `persist` только для UI-слайса (`gantt_weekWidth`, фильтры) — данные не кэшировать.
2. Синхронизация `readiness` / `payment` с бэкендом: `setStagePayment` уже принимает частичный патч.
3. Календарные даты: добавить в `meta.startDate` и считать `date = startDate + week * 7`,
   не меняя структуру полос.
4. Сценарий сдвига: хранить `gantt_shiftWeeks` и прибавлять к `weekStart` при раскладке.
