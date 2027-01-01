// features/ProcessStage/types/types.ts
import type { OperationParticipant } from "../../ProcessShared/types/models";

/** Открытая модалка фичи ProcessStage. */
export type ActiveModal =
  | null
  | { kind: "stub"; title: string }                             // Заглушка раздела
  | { kind: "form"; participant: OperationParticipant };        // Форма участника