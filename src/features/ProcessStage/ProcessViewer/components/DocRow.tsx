import { cn } from "@/utils/cn";

/**
 * Строка документа: код · полное название (уменьшенный шрифт).
 */

interface Props {
  code?: string;       // Краткий код ("План трасс")
  name: string;        // Полное название
  className?: string;  // Доп. классы
}

export function DocRow({ code, name, className }: Props) {
  return (
    <div className={cn("text-xs leading-snug", className)}>
      {code && <span className="text-muted-foreground">{code} · </span>}
      {name}
    </div>
  );
}