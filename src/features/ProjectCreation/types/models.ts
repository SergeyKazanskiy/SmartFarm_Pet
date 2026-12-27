import type { DocId, OperationId, ProjectCreationLevel, RoleId, SlideTransitionKind, StageId } from "./types";

/** Описание роли для сцены уровня 1 и сценария уровня 2. */
export interface RoleConfigItem {
  id: RoleId; // Идентификатор роли
  titleKey: string; // Ключ локализации заголовка
  noteKey: string; // Ключ локализации пояснения
  fallbackTitle: string; // Резервный заголовок
  fallbackNote: string; // Резервное пояснение
}

/** Описание этапа жизненного цикла 01–05. */
export interface StageConfigItem {
  id: StageId; // Идентификатор этапа
  code: string; // Номер шага (01..05)
  labelKey: string; // Ключ локализации названия
  fallbackLabel: string; // Резервное название
}

/** Описание документа. */
export interface DocConfigItem {
  id: DocId; // Идентификатор документа
  labelKey: string; // Ключ локализации названия
  fallbackLabel: string; // Резервное название
}

/** Описание действия блока эксплуатации. */
export interface OperationConfigItem {
  id: OperationId; // Идентификатор действия
  labelKey: string; // Ключ локализации подписи
  fallbackLabel: string; // Резервная подпись
}

/** Слой внутри слайда уровня 2. */
export interface SlideLayerItem {
  id: string; // Уникальный идентификатор слоя
  labelKey: string; // Ключ подписи слоя
  fallbackLabel: string; // Резервная подпись
  roleId?: RoleId; // Опциональная иконка роли
  docId?: DocId; // Опциональная графика документа
  operationId?: OperationId; // Опциональная иконка операции
  material?: string; // Опциональный data-material
}

/** Слайд процесса создания проекта на уровне 2. */
export interface CreationStepSlide {
  id: string; // Уникальный идентификатор слайда
  stepCode: string; // Код шага (например, 01)
  titleKey: string; // Ключ заголовка слайда
  descriptionKey: string; // Ключ описания слайда
  fallbackTitle: string; // Резервный заголовок
  fallbackDescription: string; // Резервное описание
  layers: SlideLayerItem[]; // Слои сцены слайда
}

/** Конфигурация анимации перехода между слайдами уровня 2. */
export interface SlideTransitionConfig {
  kind: SlideTransitionKind; // Тип перехода
  durationMs: number; // Длительность в мс
  easing: string; // CSS timing-function или токен
}

/** Публичные пропсы компонента ProjectCreation. */
export interface ProjectCreationProps {
  className?: string; // Дополнительные классы контейнера
  clientImageSrc?: string; // Путь к изображению клиента
  initialLevel?: ProjectCreationLevel; // Начальный уровень
  slidesByRole?: Partial<Record<RoleId, CreationStepSlide[]>>; // Сценарии слайдов по ролям
  transitionConfig?: Partial<SlideTransitionConfig>; // Переопределение конфига переходов
  autoplayIntervalMs?: number; // Интервал автоплея в мс
  onRoleSelect?: (roleId: RoleId) => void; // Колбэк выбора роли
}