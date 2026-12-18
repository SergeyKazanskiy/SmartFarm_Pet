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

        return (
          /* Обертка нужна для drop-shadow, так как clip-path на самой кнопке обрежет тень */
          <div
            key={item.id}
            className={cn(
              'relative transition-transform duration-150',
              !isFirst && '-ml-2',
              /* Приподнимаем активную кнопку над соседними и даем ей более глубокую тень */
              active
                ? 'z-10 -translate-y-px drop-shadow-[0_3px_4px_rgba(37,99,235,0.35)]'
                : 'z-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.12)]'
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onClick(item.id)}
              style={{ clipPath: isFirst ? FIRST_CLIP : NEXT_CLIP }}
              className={cn(
                'inline-flex h-8 cursor-pointer items-center whitespace-nowrap pr-4 text-xs font-medium transition-all select-none',
                'active:translate-y-px', // Эффект нажатия
                isFirst ? 'rounded-l-md pl-4' : 'pl-6',
                active === false
                  ? /* Неактивная: синий градиент + яркий блик сверху (inset_0_1px_0) + темная нижняя грань */
                    'bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(0,0,0,0.25)] hover:from-blue-600 hover:to-blue-700'
                  : /* Активная: светлый градиент + белый блик сверху + мягкая тень снизу */
                    'bg-gradient-to-b from-gray-200 to-blue-300 text-gray-700 shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.1)] hover:from-gray-50 hover:to-gray-200'
              )}
            >
              {item.name}
            </button>
          </div>
        );
      })}
    </div>
  );
}
