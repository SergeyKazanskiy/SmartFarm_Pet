import { BOOKSHELF_HEADER_BG_IMAGE, bookshelfBadgeClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Бейджик с названием шкафа, по центру сверху.
 */

interface Props {
  title: string;             // Название шкафа
  className?: string;        // Доп. классы
}

export function BookshelfBadge({ title, className }: Props) {
  return (
    <div
      className={cn(bookshelfBadgeClasses, "shadow-[var(--shadow-sm)]", className)}
      style={{ backgroundImage: BOOKSHELF_HEADER_BG_IMAGE, backgroundSize: "cover" }}
    >
      <span className="text-foreground font-[var(--font-weight-semibold)] whitespace-nowrap">
        {title}
      </span>
    </div>
  );
}