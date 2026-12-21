import { BarChart2 } from "@/features/dashboard/components/icons";

/**
 * Состояние "нет данных": иконка + подпись.
 */

interface Props {
  message?: string;
}

export function ChartEmpty({ message = "Нет данных для отображения" }: Props) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-muted-foreground">
      {/* Иконка-заглушка */}
      <BarChart2 className="h-10 w-10 mb-2 stroke-1 opacity-50" />
      <span className="text-xs">{message}</span>
    </div>
  );
}