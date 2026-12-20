export function formatValue(
    value: number,
    format?: "number" | "currency" | "percent" | "weight",
    unit?: string
  ): string {
    if (value == null || isNaN(value)) return "—";
  
    let formatted = "";
    switch (format) {
      case "currency":
        formatted = new Intl.NumberFormat("ru-RU", {
          style: "currency",
          currency: "UAH",
          maximumFractionDigits: 0,
        }).format(value);
        break;
      case "percent":
        formatted = `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
        break;
      case "weight":
        formatted = `${new Intl.NumberFormat("ru-RU").format(value)} т`;
        break;
      default:
        formatted = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(value);
    }
  
    return unit && format !== "weight" && format !== "currency"
      ? `${formatted} ${unit}`
      : formatted;
  }