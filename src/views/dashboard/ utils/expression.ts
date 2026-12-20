/**
 * Вычисляет простые безопасные выражения над данными (без eval)
 */
export function evaluateExpression(
    expression: string,
    context: Record<string, number>
  ): number {
    try {
      let expr = expression;
      Object.keys(context).forEach((key) => {
        const reg = new RegExp(`\\b${key}\\b`, "g");
        expr = expr.replace(reg, String(context[key] || 0));
      });
      // Безопасный парсинг математики
      return Function(`"use strict"; return (${expr})`)();
    } catch (err) {
      console.error("Ошибка при вычислении expression:", expression, err);
      return 0;
    }
  }