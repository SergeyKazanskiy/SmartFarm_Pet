// features/ProcessStage/views/StubModalView.tsx
"use client";

import { ModalShell } from "../components/ModalShell";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";

/**
 * Заглушка для попапов шапки задачи и кнопки «Доп. требования».
 */

interface Props {
  title: string;      // Заголовок (уже переведён)
  onClose: () => void; // Закрыть
}

export function StubModalView({ title, onClose }: Props) {
  const { str } = useTranslations();
  return (
    <ModalShell title={title} onClose={onClose}>
      <p className="text-sm text-muted-foreground">{str("stub.title")}</p>
    </ModalShell>
  );
}