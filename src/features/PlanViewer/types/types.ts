// Типы фичи «PlanViewer»: viewport и пропсы инфраструктуры pan/zoom.

/** Видимая область мира (соответствует SVG viewBox). */
export interface Viewport {
    x: number; // X начала viewBox (мир)
    y: number; // Y начала viewBox (мир)
    w: number; // ширина viewBox (мир)
    h: number; // высота viewBox (мир)
  }
  
  /** Пропсы PlanViewer. */
  export interface PlanViewerProps {
    viewport: Viewport;                       // Видимая область (controlled)
    onViewportChange: (v: Viewport) => void;  // Колбэк изменения (pan/zoom)
    gridStepM: number | null;                 // Шаг сетки (мир), null — без сетки
    minW?: number;                            // Мин. ширина viewBox (макс zoom in)
    maxW?: number;                            // Макс. ширина viewBox (макс zoom out)
    className?: string;                       // Доп. классы контейнера
    style?: React.CSSProperties;              // Доп. стили контейнера
    children?: React.ReactNode;               // Оверлеи (SVG-элементы в мировых координатах)
  }