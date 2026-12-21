import { IndicatorWidgetConfig } from "../types/dashboard";
import { evaluateExpression } from "./expression";

export function processAggregation(
  data: Record<string, unknown>[],
  config: IndicatorWidgetConfig
): { value: number; comparisonValue?: number } {
  if (!data || data.length === 0) return { value: 0 };

  const extractNumbers = (field: string) =>
    data.map((row) => Number(row[field])).filter((v) => !isNaN(v));

  const calculate = (field: string, agg: string) => {
    const nums = extractNumbers(field);
    if (nums.length === 0) return 0;

    switch (agg) {
      case "SUM":
        return nums.reduce((a, b) => a + b, 0);
      case "AVG":
        return nums.reduce((a, b) => a + b, 0) / nums.length;
      case "MIN":
        return Math.min(...nums);
      case "MAX":
        return Math.max(...nums);
      case "COUNT":
        return data.length;
      default:
        return nums[nums.length - 1] || 0;
    }
  };

  if (config.aggregation === "EXPRESSION" && config.expression) {
    // Собираем суммы по каждому полю для выражения
    const fieldsInExpr = config.expression.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) || [];
    const contextMap: Record<string, number> = {};
    fieldsInExpr.forEach((f) => {
      contextMap[f] = calculate(f, "SUM");
    });
    return { value: evaluateExpression(config.expression, contextMap) };
  }

  const mainVal = calculate(config.field, config.aggregation || "SUM");
  let compVal: number | undefined;

  if (config.comparisonField) {
    compVal = calculate(config.comparisonField, config.aggregation || "SUM");
  }

  return { value: mainVal, comparisonValue: compVal };
}