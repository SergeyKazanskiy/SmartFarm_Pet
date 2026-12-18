
import type { HTMLAttributes } from "react";

type SectionHeaderProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  question?: string;
};

export function SectionHeader({ title, question, className = "", ...props }: SectionHeaderProps) {
  return (
    <header className={className} {...props}>
      {title && (
        <h2 className="text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
          {title}
        </h2>
      )}

      {question && (
        <p className="mt-4 text-xl text-white/90 drop-shadow md:text-2xl">
          {question}
        </p>
      )}
    </header>
  );
}
