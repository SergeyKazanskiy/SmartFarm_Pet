"use client";

import { useEffect } from "react";
import { useWeatherStore } from "@/stores/useWeatherStore";


export function TestPage() {
    const showWeather = useWeatherStore((state) => state.showWeather);
    
    useEffect(() => {
        alert('WeatherBackdrop!!!!!!!!!!!!!!!!!  ' + showWeather);
    },[showWeather]);

    return <div className="p-6">TestPage</div>;
  }