"use client";

import { useEffect, useRef, useState } from "react";
import { useWeatherStore } from "@/stores/useWeatherStore";
import { drawSky, drawSun, drawCloud, tickCloud, createCloud, type Cloud } from "@/utils/canvasUtils";
import { useRain } from "./hooks/useRain";
import { useSnow } from "./hooks/useSnow";
import { useStars } from "./hooks/useStars";
import { useMoon } from "./hooks/useMoon";

/*
* Full-screen animated weather canvas.
* Renders sky, sun/moon, clouds, precipitation, stars.
* Uses requestAnimationFrame for smooth animations.
*/

const CLOUD_COUNT = 7;

export default function WeatherCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { timeOfDay, precipitation, showSun, showClouds, showMoon, showStars, showNightClouds } = useWeatherStore();

  const [dims, setDims] = useState({ w: 0, h: 0 });
  const ctxRef    = useRef<CanvasRenderingContext2D | null>(null);
  const cloudsRef = useRef<Cloud[]>([]);
  const tickRef   = useRef(0);
  const animRef   = useRef(0);

  const isNight = timeOfDay === "night";

  // Resize
  useEffect(() => {
    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvasRef.current) {
        canvasRef.current.width  = w;
        canvasRef.current.height = h;
      }
      setDims({ w, h });
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Init ctx
  useEffect(() => {
    if (!canvasRef.current) return;
    ctxRef.current = canvasRef.current.getContext("2d");
  }, []);

  // Init clouds
  useEffect(() => {
    if (!dims.w) return;
    cloudsRef.current = Array.from({ length: CLOUD_COUNT }, () => createCloud(dims.w, dims.h));
  }, [dims.w, dims.h]);

  const rain  = useRain(ctxRef.current,  dims.w, dims.h, precipitation === "rain",  isNight);
  const snow  = useSnow(ctxRef.current,  dims.w, dims.h, precipitation === "snow");
  const stars = useStars(ctxRef.current, dims.w, dims.h, isNight && showStars);
  const moon  = useMoon(ctxRef.current,  dims.w, dims.h, isNight && showMoon);

  // Animation loop
  useEffect(() => {
    if (!dims.w) return;

    function frame() {
      const ctx = ctxRef.current;
      if (!ctx) { animRef.current = requestAnimationFrame(frame); return; }

      tickRef.current++;
      const tick = tickRef.current;
      const { w, h } = dims;

      drawSky(ctx, w, h, timeOfDay, precipitation); // 1. Sky
      if (isNight && showStars) stars.draw(); // 2. Stars (night only, behind everything else)
      if (isNight && showMoon) moon.draw(tick); // 3. Moon (night)
      if (!isNight && showSun) drawSun(ctx, w, h, tick); // 4. Sun (day)

      const cloudsVisible = isNight ? showNightClouds : showClouds; // 5. Clouds
      if (cloudsVisible) {
        for (const c of cloudsRef.current) {
          drawCloud(ctx, c, isNight);
          tickCloud(c, w, h);
        }
      }

      // 6. Precipitation
      if (precipitation === "rain") rain.draw();
      if (precipitation === "snow") snow.draw();

      animRef.current = requestAnimationFrame(frame);
    }

    animRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animRef.current);
  }, [dims, timeOfDay, precipitation, showSun, showClouds, showMoon, showStars, showNightClouds, rain, snow, stars, moon, isNight]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
