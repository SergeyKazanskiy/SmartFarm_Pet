// features/ProcessStage/views/OperationDocsSection.tsx
"use client";

import type { DocumentCatalogItem } from "../types/models";
import { SectionLabel } from "../components/SectionLabel";
import { DocRow } from "../components/DocRow";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Секция «Документы»: список обязательных документов операции.
 */

interface Props {
  docIds: string[];                       // requiredDocs операции (docTypeId)
  documents: DocumentCatalogItem[];       // Каталог документов
}

export function OperationDocsSection({ docIds, documents }: Props) {
  const { str } = useTranslations();
  if (docIds.length === 0) return null;
  return (
    <div className="flex flex-col gap-xs">
      <SectionLabel>{str("phone.documents")}</SectionLabel>
      {docIds.map((id) => {
        const doc = documents.find((d) => d.docTypeId === id);
        return (
          <DocRow key={id} code={doc?.code} name={doc?.name ?? id} />
        );
      })}
    </div>
  );
}