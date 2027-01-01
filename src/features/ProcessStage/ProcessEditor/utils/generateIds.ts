// ============================================================================
// generateIds.ts — Генерация уникальных ID для задач, операций и кодов
// ============================================================================

/**
 * Генерирует следующий id вида `${prefix}-01` (с паддингом до 2 знаков),
 * не пересекающийся с already.
 */
export function generateId(prefix: string, existing: string[]): string {
    const re = new RegExp(`^${prefix}-(\\d+)$`);
    let max = 0;
    for (const id of existing) {
      const m = id.match(re);
      if (m) {
        const n = parseInt(m[1], 10);
        if (Number.isFinite(n) && n > max) max = n;
      }
    }
    return `${prefix}-${String(max + 1).padStart(2, "0")}`;
  }
  
  /**
   * Генерирует следующий код вида `ЗАДАЧА-N` (без паддинга).
   */
  export function generateTaskCode(existing: string[]): string {
    const re = /^ЗАДАЧА-(\d+)$/;
    let max = 0;
    for (const c of existing) {
      const m = c.match(re);
      if (m) {
        const n = parseInt(m[1], 10);
        if (Number.isFinite(n) && n > max) max = n;
      }
    }
    return `ЗАДАЧА-${max + 1}`;
  }