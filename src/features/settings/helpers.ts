// features/settings/helpers.ts

/** Резолвит "materials.metal.gold" в значение объекта переводов. */
export function tByPath(dict: Record<string, unknown>, path: string): string {
    const value = path.split(".").reduce<unknown>((acc, key) => {
      if (acc && typeof acc === "object" && key in acc) {
        return (acc as Record<string, unknown>)[key];
      }
      return undefined;
    }, dict);
    return typeof value === "string" ? value : path;
  }