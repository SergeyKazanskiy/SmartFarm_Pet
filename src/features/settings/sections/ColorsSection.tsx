import { useThemeStore } from '@/stores/useThemeStore';
import { PRESETS } from '@/types/theme-presets';
import { useTranslations } from '../locales/useTranslations';
import { cn } from "@/utils/cn";
import { useId } from 'react';

/*
* Компонент для управления темой оформления приложения.
* Использует глобальное состояние из themeStore для управления цветовой схемой и пресетами.
* При переключении темы также обновляет время суток в weatherStore для синхронизации погодных эффектов.
* Включает предустановленные темы, отображаемые в виде карточек с цветовой палитрой и названием.
*/

export const ColorsSection = () => {
  const { hue, lightness, chroma, setHue, setLightness, setChroma, applyPreset } = useThemeStore();
  const t = useTranslations();
  const baseId = useId();

  return (
    <section className={cn(`flex flex-col gap-3`, `themeSection`)}>

      {/* Hue */}
      <div className="flex flex-col gap-4 py-2">
        <div className="flex flex-col gap-1.5 mb-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <label htmlFor={`${baseId}-hue`}>{t.ThemeMenu.hue}</label>
            <span className="opacity-70">{hue}°</span>
          </div>
          <input type="range" min="0" max="360" value={hue} className="hue-slider" 
            onChange={e => setHue(+e.target.value)}
          />
        </div>

        {/* Lightness */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <label htmlFor={`${baseId}-light`}>{t.ThemeMenu.light}</label>
            <span className="opacity-70">{Math.round(lightness * 100)}%</span>
          </div>
          <input type="range" min="0.3" max="0.9" step="0.01" value={lightness} className="w-full" 
            onChange={e => setLightness(+e.target.value)}
          />
         </div>

        {/* Chroma */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <label htmlFor={`${baseId}-chroma`}>{t.ThemeMenu.chroma}</label>
            <span className="opacity-70">{chroma}</span>
          </div>
          <input type="range" min="0.3" max="0.9" step="0.01" value={chroma} className="w-full" 
            onChange={e => setChroma(+e.target.value)}
          />
        </div>
      </div>

      {/* PRESETS */}
      <div className="grid grid-cols-5 gap-0.5">
        {Object.entries(PRESETS).map(([key, p]) => (
          <button key={key} onClick={() => applyPreset(key as any)} className={cn(`flex flex-col gap-1.5 rounded-lg p-1`, `presetCard`)}>
            <div style={{ backgroundColor: `oklch(${p.lightness} ${p.chroma} ${p.hue})` }} className="w-full h-7 rounded-md" />
            <span className="truncate w-full">{key}</span>
          </button>
        ))}
      </div>
    </section>
  );
};