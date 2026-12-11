"use client";

import { useWeatherStore } from "@/stores/useWeatherStore";

export default function Navbar() {
  const showWeather = useWeatherStore((state) => state.showWeather);
  const setShowWeather = useWeatherStore((state) => state.setShowWeather);

  return (
    <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-white px-6">
      <span className="font-bold">MyApp</span>

      <button
        onClick={() => setShowWeather(!showWeather)}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        {showWeather ? "Скрыть погоду" : "Показать погоду"}
      </button>
    </nav>
  );
}
