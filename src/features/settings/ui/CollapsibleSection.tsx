"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/icons/icon";
import { cn } from "@/utils/cn";

/*
CollapsibleSection — компонент, который отображает заголовок с кнопкой раскрытия/сворачивания и контент.
Используется для группировки настроек в панели настроек.
При клике на заголовок контент скрывается/показывается с анимацией.
*/

interface CollapsibleSectionProps {
  title: string;
  defaultOpen?: boolean;
  actions?: ReactNode;
  children: ReactNode;
}

export function CollapsibleSection({
  title,
  defaultOpen = false,
  actions,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-[var(--color-border)]">
      <header className="flex items-center justify-between gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex flex-1 items-center gap-2 text-left text-sm font-[var(--font-weight-medium)] transition-colors hover:text-[var(--color-primary)]"
        >
          <span
            className={cn(
              "inline-flex transition-transform duration-200",
              open ? "rotate-0" : "-rotate-90",
            )}
          >
            <Icon name="chevron" size={16} strokeWidth={2} />
          </span>
          <span>{title}</span>
        </button>
        {actions && <div className="flex items-center gap-1">{actions}</div>}
      </header>
      {open && <div className="px-4 pb-3">{children}</div>}
    </section>
  );
}