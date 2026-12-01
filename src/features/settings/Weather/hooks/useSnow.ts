"use client";

import { useEffect, useRef } from "react";
import { rnd } from "@/utils/canvasUtils";

const COUNT = 180;

interface Flake {
  x: number; y: number; radius: number;
  speedY: number; speedX: number;
  swayAmplitude: number; swaySpeed: number; swayOffset: number;
  opacity: number; opacityDelta: number;
  glow: boolean; tick: number;
}

function createFlake(w: number, h: number, fromTop = false): Flake {
  const radius = rnd(1.2, 4.5);
  return {
    x: rnd(0, w),
    y: fromTop ? rnd(-50, -5) : rnd(0, h),
    radius,
    speedY:        rnd(0.4, 1.8) * (radius / 3),
    speedX:        rnd(-0.35, 0.35),
    swayAmplitude: rnd(0.3, 1.2),
    swaySpeed:     rnd(0.005, 0.02),
    swayOffset:    rnd(0, Math.PI * 2),
    opacity:       rnd(0.5, 1.0),
    opacityDelta:  rnd(0.003, 0.012) * (Math.random() < 0.5 ? 1 : -1),
    glow:   radius > 3.2,
    tick:   0,
  };
}

export function useSnow(
  ctx: CanvasRenderingContext2D | null,
  width: number,
  height: number,
  active: boolean
) {
  const flakesRef = useRef<Flake[]>([]);

  useEffect(() => {
    if (!active) { flakesRef.current = []; return; }
    flakesRef.current = Array.from({ length: COUNT }, () => createFlake(width, height, false));
  }, [active, width, height]);

  function draw() {
    if (!ctx || !active) return;
    const flakes = flakesRef.current;
    for (const f of flakes) {
      f.tick++;
      f.x += f.speedX + f.swayAmplitude * Math.sin(f.tick * f.swaySpeed + f.swayOffset);
      f.y += f.speedY;
      f.opacity += f.opacityDelta;
      if (f.opacity <= 0.3 || f.opacity >= 1.0) f.opacityDelta *= -1;
      f.opacity = Math.max(0.3, Math.min(1.0, f.opacity));
      if (f.y > height + 10) Object.assign(f, createFlake(width, height, true));
      if (f.x < -10) f.x = width + 5;
      if (f.x > width + 10) f.x = -5;
      ctx.save();
      ctx.globalAlpha = f.opacity;
      if (f.glow) {
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 3.5);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.4, "rgba(200,230,255,0.7)");
        g.addColorStop(1, "rgba(180,210,255,0)");
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }
      const core = ctx.createRadialGradient(f.x - f.radius * 0.3, f.y - f.radius * 0.3, 0, f.x, f.y, f.radius);
      core.addColorStop(0, "rgba(255,255,255,1)");
      core.addColorStop(1, "rgba(180,220,255,0.6)");
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();
      ctx.restore();
    }
  }
  return { draw };
}
