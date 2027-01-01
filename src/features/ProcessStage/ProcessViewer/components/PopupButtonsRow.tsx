// features/ProcessStage/components/PopupButtonsRow.tsx
"use client";

import { TASK_POPUP_ITEMS } from "../../ProcessShared/types/constants";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { IconButton } from "./IconButton";
import { getPopupIcon } from "../../ProcessShared/components/icons";

/**
 * Ряд из 6 popup-кнопок в шапке задачи (все в MVP открывают stub-модалку).
 */

interface Props {
  onClick: (labelKey: string) => void; // Колбэк с ключом локали (напр. "taskHeader.params")
}

export function PopupButtonsRow({ onClick }: Props) {
  const { str } = useTranslations();
  return (
    <div className="flex items-center gap-xs">
      {TASK_POPUP_ITEMS.map((item) => (
        <IconButton
          key={item.key}
          icon={getPopupIcon(item.iconHint)}
          label={str(item.labelKey)}
          onClick={() => onClick(item.labelKey)}
        />
      ))}
    </div>
  );
}