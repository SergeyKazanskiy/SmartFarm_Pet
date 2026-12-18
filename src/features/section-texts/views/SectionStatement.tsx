
import type { HTMLAttributes } from "react";
import { cn } from '@/utils/cn';

/**
 * Компонент для отображения текста-заявления в секции. Используется для выделения ключевых утверждений или сообщений.
 */

type SectionStatementProps = HTMLAttributes<HTMLParagraphElement> & {
  children: React.ReactNode;
};

export function SectionStatement({ children, className, ...props }: SectionStatementProps) {
  return (
    <p
      className={cn(
        "text-[length:var(--text-section-statement)] font-[var(--font-weight-semibold)] text-[var(--color-foreground)] drop-shadow-[var(--drop-shadow-text)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
