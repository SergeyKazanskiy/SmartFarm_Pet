// features/ProcessStage/views/OperationFooterSection.tsx
import type { ProcessOperation } from "../types/models";
import { ProgressBar } from "../components/ProgressBar";
import { ProgressFooter } from "../components/ProgressFooter";
import { getFormSteps } from "../utils/formSteps";

/**
 * Футер телефона: полоса прогресса + строка шагов/времени.
 * Прижат к низу карточки через mt-auto.
 */

interface Props {
  operation: ProcessOperation; // Операция
  progress: number;            // 0..100
}

export function OperationFooterSection({ operation, progress }: Props) {
  const steps = getFormSteps(operation);
  const normTotal = operation.normTimeMin * operation.qtyPlanned;
  return (
    <div className="flex flex-col gap-xs mt-auto pt-2">
      <ProgressBar value={progress} />
      <ProgressFooter
        stepsDone={steps.done}
        stepsTotal={steps.total}
        actualMin={operation.actualMin}
        normMinTotal={normTotal}
      />
    </div>
  );
}