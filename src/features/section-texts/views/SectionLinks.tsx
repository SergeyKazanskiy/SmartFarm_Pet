
import type { HTMLAttributes } from "react";
import { cn } from '@/utils/cn';
import { type SectionLinkItem } from '../types';

/**
 * Компонент для отображения ссылок на модальные окна в секции.
 * Используется для предоставления пользователю возможности открыть
 * дополнительные модальные окна с информацией или действиями.
*/

type SectionLinksProps = HTMLAttributes<HTMLDivElement> & {
  links: SectionLinkItem[];
  onOpenModal: (key: string) => void;
};

export function SectionLinks({ links, onOpenModal, className, ...props }: SectionLinksProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-3", className)}
      {...props}
    >
      {links.map((link) => (
        <button
          key={link.modal}
          type="button"
          onClick={() => onOpenModal(link.modal)}
          className="pointer-events-auto cursor-pointer text-left text-[length:var(--text-section-link)] font-[var(--font-weight-medium)] text-[var(--color-foreground)] underline decoration-current/50 underline-offset-4 drop-shadow-[var(--drop-shadow-text)] transition-all duration-[calc(200ms/var(--speed-scale,1))] hover:translate-x-[calc(3px*var(--shift-scale))] hover:text-[var(--color-muted-foreground)] hover:decoration-current"
        >
          {link.label}
        </button>
      ))}
    </div>
  );
}