// features/ProcessStage/components/FormFieldRow.tsx

/**
 * Строка поля в модалке формы (read-only): label сверху, значение снизу.
 */

interface Props {
    label: string;      // Название поля
    value: string;      // Уже отформатированное значение
    required?: boolean; // Обязательное (звёздочка)
  }
  
  export function FormFieldRow({ label, value, required }: Props) {
    return (
      <div className="flex flex-col gap-xs text-sm">
        <span className="text-xs text-muted-foreground">
          {label}
          {required && <span className="text-indicator-danger ml-0.5">*</span>}
        </span>
        <span className="font-[var(--font-weight-medium)]">{value}</span>
      </div>
    );
  }