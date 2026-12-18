
import type { HTMLAttributes } from "react";
import { cn } from '@/utils/cn';

/**
 * Компонент для отображения подписи к секции.
 * Используется для предоставления дополнительной информации или контекста к содержимому секции.
 */

type SectionCaptionProps = HTMLAttributes<HTMLParagraphElement> & {
  children: React.ReactNode;
};

export function SectionCaption({ children, className, ...props }: SectionCaptionProps) {
  return (
    <p
      className={cn(
        "text-[length:var(--text-section-caption)] font-[var(--font-weight-normal)] text-[var(--color-muted-foreground)] drop-shadow-[var(--drop-shadow-text)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}