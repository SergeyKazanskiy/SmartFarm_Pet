import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TimeOfDay, Precipitation } from '@/types/weather';

/*
* Состояние для управления погодой в приложении.
* Позволяет изменять время суток, тип осадков и отображение различных погодных элементов.
*/

interface WeatherState {
  showWeather: boolean;
  timeOfDay: TimeOfDay;
  precipitation: Precipitation;

  showStars: boolean;
  showMoon: boolean;
  showSun: boolean;
  showClouds: boolean;
  showNightClouds: boolean;

  setShowWeather: (v: boolean) => void;
  setTimeOfDay: (v: TimeOfDay) => void;
  setPrecipitation: (v: Precipitation) => void;

  setShowStars: (v: boolean) => void;
  setShowMoon: (v: boolean) => void;
  setShowSun: (v: boolean) => void;
  setShowClouds: (v: boolean) => void;
  setShowNightClouds: (v: boolean) => void;
}

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set) => ({
      showWeather: false,
      timeOfDay: 'day',
      precipitation: "rain",
      
      showStars: true,
      showMoon: true, 
      showSun: true,
      showClouds: true,
      showNightClouds: true,

      setShowWeather: (showWeather) => set({ showWeather }),
      setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
      setPrecipitation: (precipitation) => set({ precipitation }),

      setShowStars: (showStars) => set({ showStars }),
      setShowMoon: (showMoon) => set({ showMoon }),
      setShowSun: (showSun) => set({ showSun }),
      setShowClouds: (showClouds) => set({ showClouds }),
      setShowNightClouds: (showNightClouds) => set({ showNightClouds }),
    }),
    { name: 'app-weather-state' }
  )
);
