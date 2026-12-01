import { useWeatherStore } from "@/stores/useWeatherStore";
import { Toggle } from "@/components/ui/buttons/Toggle";
import { Checkbox } from "@/components/ui/inputs/Checkbox";
import { Icon } from "@/components/icons/icon";
import { useTranslations } from '../locales/useTranslations';

/*
* Компонент для управления отображением погодных эффектов в зависимости от времени суток.
* Использует глобальное состояние из weatherStore для управления настройками.
* Включает чекбокс для отображения/скрытия всех погодных эффектов и переключатели для отдельных эффектов.
* В ночное время доступны настройки для звёзд и луны, в дневное - для солнца.
* Также есть общая настройка для облаков и осадков.
*/

export const BackgroundSection = () => {
  const { timeOfDay, showStars, showMoon, showSun, showNightClouds, showClouds, precipitation, showWeather,
    setShowStars, setShowMoon, setShowSun, setShowNightClouds, setShowClouds, setPrecipitation, setShowWeather } = useWeatherStore();
  
  const isNight = timeOfDay === "night";
  const t = useTranslations().WhetherMenu;

  return (
      <section className="flex flex-col gap-4 text-[12px] font-bold tracking-widest p-4">
        {/* Заголовок с чекбоксом управления отображением */}
        <header className="flex items-center justify-between">
          <span>{t.header /* Погода */}</span>
          <Checkbox 
            checked={showWeather} 
            onChange={setShowWeather} 
          />
        </header>

        {/* Настройки отображаются только если showWeather === true */}
        {showWeather && (
          <>
            {/* Блок с настройками для дня и ночи */}
            <div className="flex flex-col gap-2">
              {isNight ? (
                <>
                  <Toggle label={t.stars /* Звёзды */} checked={showStars} onChange={setShowStars}
                    icon={<Icon name="bell" className="w-4 h-4 opacity-50"/>}
                  />
                  <Toggle label={t.moon /* Луна */} checked={showMoon} onChange={setShowMoon}
                    icon={<Icon name="moon" className="w-4 h-4 opacity-50"/>}
                  /> 
                </>
              ) : (
                <Toggle label={t.sun /* Солнце */} checked={showSun} onChange={setShowSun}
                  icon={<Icon name="sun" className="w-4 h-4 opacity-50"/>}
                />
              )}
              <Toggle label={t.clouds /* Облака */} checked={isNight ? showNightClouds : showClouds}
                onChange={isNight ? setShowNightClouds : setShowClouds}
                icon={<Icon name="folder" className="w-4 h-4 opacity-50"/>} 
              />
            </div>

            {/* Блок с настройками осадков */}
            <div className="border-t border-white/10 pt-2">
              <header className="mb-4">{t.precipitation /* Осадки */}</header>

              <div className="flex flex-col gap-2">
                <Toggle label={t.rain /* Дождь */} checked={precipitation === "rain"}
                  onChange={(v) => setPrecipitation(v ? "rain" : "none")}
                  icon={<Icon name="rain" className="w-4 h-4 opacity-50"/>}
                />
                <Toggle label={t.snow /* Снег */} checked={precipitation === "snow"}
                  onChange={(v) => setPrecipitation(v ? "snow" : "none")}
                  icon={<Icon name="snow" className="w-4 h-4 opacity-50"/>}
                />
              </div>
            </div>
          </>
        )}
      </section>
  );
};