import { type TextPart } from '../types';

/**
 * Сложный текст, который может содержать ссылки на модальные окна.
 */

type RichTextProps = {
  parts: TextPart[];
  onOpenModal: (key: string) => void;
};

export default function RichText({ parts, onOpenModal }: RichTextProps) {
  return (
    <>
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={index}>{part.value}</span>;
        }

        return (
          <button
            key={index}
            type="button"
            onClick={() => onOpenModal(part.key)}
            className="pointer-events-auto cursor-pointer font-[var(--font-weight-medium)] text-[var(--color-foreground)] underline decoration-current/50 underline-offset-4 transition-colors duration-[calc(200ms/var(--speed-scale,1))] hover:text-[var(--color-muted-foreground)] hover:decoration-current"
          >
            {part.label}
          </button>
        );
      })}
    </>
  );
}
