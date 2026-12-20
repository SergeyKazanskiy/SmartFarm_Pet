import { cn } from '@/utils/cn';
import { SelectItem } from '@/types/file-manager';

/*
FlowTabs — компонент, который отображает горизонтальные вкладки с закругленными углами и стрелкой на правом краю.
*/

interface Props {
  label?: string;
  items: SelectItem[];
  selectedId: string | null;
  onClick: (id: string) => void;
  className?: string;
}

const FIRST_CLIP = 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)';
const NEXT_CLIP = 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 10px 50%)';

export function FlowTabs({ label, items, selectedId, onClick, className }: Props) {
  return (
    <div role="tablist" aria-label={label} className={cn('flex items-center', className)}>
      {items.map((item, i) => {
        const isFirst = i === 0;
        const active = item.id === selectedId;
        const clip = isFirst ? FIRST_CLIP : NEXT_CLIP;

        return (
          /* 1. Внешний слой: глубокая 3D-тень под кнопкой + легкий подъем активной вкладки */
          <div
            key={item.id}
            className={cn(
              'relative transition-transform duration-[calc(150ms/var(--speed-scale,1))]',
              !isFirst && '-ml-2',
              active
                ? 'z-10 -translate-y-[1.5px] drop-shadow-[0_4px_5px_rgba(0,0,0,0.38)]'
                : 'z-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.22)] hover:z-10 hover:-translate-y-px'
            )}
          >
            {/* 2. Тончайшая 3D-фаска (0.5px): светлая сверху и темная снизу по всем скосам */}
            <div
              style={{ clipPath: clip }}
              className={cn(
                'p-[0.5px] transition-colors',
                isFirst && 'rounded-l-md',
                active
                  ? 'bg-gradient-to-b from-white/75 via-white/20 to-black/45'
                  : 'bg-gradient-to-b from-white/55 via-[var(--color-border)] to-black/35'
              )}
            >
              {/* 3. Сама кнопка с объемным градиентом и внутренним бликом */}
              <button
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onClick(item.id)}
                style={{ clipPath: clip }}
                className={cn(
                  'inline-flex h-8 cursor-pointer items-center whitespace-nowrap pr-4 text-[0.8125rem] font-[var(--font-weight-medium)] transition-all select-none',
                  'active:translate-y-px',
                  isFirst ? 'rounded-l-[5.5px] pl-4' : 'pl-6',
                  active
                    ? /* Активная: насыщенный основной цвет + объемный блик сверху */
                      'bg-[var(--color-primary)] bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0)_45%,rgba(0,0,0,0.18)_100%)] text-[var(--color-primary-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(0,0,0,0.3)] hover:brightness-95'
                    : /* Неактивная: вторичный фон + мягкий световой градиент для выпуклости */
                      'bg-[var(--color-secondary)] bg-[linear-gradient(180deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_50%,rgba(0,0,0,0.08)_100%)] text-[var(--color-secondary-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_1px_rgba(0,0,0,0.15)]'
                )}
              >
                {item.name}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
