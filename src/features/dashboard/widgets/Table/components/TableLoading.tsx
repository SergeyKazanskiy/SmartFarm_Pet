/**
 * Скелетон загрузки таблицы.
 */

interface Props {
    className?: string;
  }
  
  export function TableLoading({ className }: Props) {
    return (
      <div className={`p-6 text-center text-muted-foreground ${className ?? ""}`}>
        {/* TODO: скелетон-строки, если понадобится */}
        …
      </div>
    );
  }