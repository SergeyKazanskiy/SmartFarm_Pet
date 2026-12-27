/* Общий планировщик таймеров переходов для машины состояний Workpieces */

let navTimer: number | null = null; // Единый активный таймер перехода

/** Очищает активный таймер перехода. */
export function clearNavigationTimers() {
  if (navTimer !== null) {
    window.clearTimeout(navTimer);
    navTimer = null;
  }
}

/** Запускает callback через delayMs, предварительно отменяя предыдущий таймер. */
export function scheduleNavigation(fn: () => void, delayMs: number) {
  clearNavigationTimers();
  navTimer = window.setTimeout(() => {
    navTimer = null;
    fn();
  }, delayMs);
}