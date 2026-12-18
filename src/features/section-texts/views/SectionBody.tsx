import type { HTMLAttributes } from "react";
import RichText from "./RichText";
import { type Paragraph } from '../types';

/**
 * Параграф текста, который может быть либо простой строкой, либо массивом частей RichText.
 */

type SectionBodyProps = HTMLAttributes<HTMLDivElement> & {
  paragraphs: Paragraph[];
  onOpenModal: (key: string) => void;
};

export function SectionBody({ paragraphs, onOpenModal, className = "", ...props }: SectionBodyProps) {
  return (
    <div className={className} {...props}>
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className="mb-[calc(1rem*var(--font-size-scale))] last:mb-0 text-[length:var(--text-section-body)] leading-relaxed font-[var(--font-weight-normal)] text-[var(--color-foreground)] drop-shadow-[var(--drop-shadow-text)]"
        >
          {typeof paragraph === "string" ? (
            paragraph
          ) : (
            <RichText parts={paragraph} onOpenModal={onOpenModal} />
          )}
        </p>
      ))}
    </div>
  );
}
