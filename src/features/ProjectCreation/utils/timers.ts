/** Единый планировщик переходов и автоплея с защитой через epoch. */

let transitionTimer: number | null = null; // Активный таймер фазы перехода
let autoplayTimer: number | null = null; // Активный таймер автоплея слайдов
let schedulerEpoch = 0; // Счётчик поколений для отмены устаревших колбэков

/** Очищает таймер фазы перехода. */
export function clearTransitionTimer(): void {
  if (transitionTimer !== null) {
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }
}

/** Очищает таймер автоплея. */
export function clearAutoplayTimer(): void {
  if (autoplayTimer !== null) {
    window.clearTimeout(autoplayTimer);
    autoplayTimer = null;
  }
}

/** Отменяет все активные таймеры и инвалидирует текущее поколение. */
export function clearAllTimers(): void {
  schedulerEpoch += 1;
  clearTransitionTimer();
  clearAutoplayTimer();
}

/** Планирует выполнение фазы перехода через delayMs. */
export function scheduleTransition(fn: () => void, delayMs: number): void {
  clearTransitionTimer();
  const epoch = schedulerEpoch;
  transitionTimer = window.setTimeout(() => {
    transitionTimer = null;
    if (epoch !== schedulerEpoch) return;
    fn();
  }, Math.max(0, delayMs));
}

/** Планирует следующий тик автоплея через intervalMs. */
export function scheduleAutoplay(fn: () => void, intervalMs: number): void {
  clearAutoplayTimer();
  const epoch = schedulerEpoch;
  autoplayTimer = window.setTimeout(() => {
    autoplayTimer = null;
    if (epoch !== schedulerEpoch) return;
    fn();
  }, Math.max(250, intervalMs));
}

/** Проверяет системную настройку prefers-reduced-motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}