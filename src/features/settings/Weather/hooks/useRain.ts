"use client";

import { useEffect, useRef } from "react";
import { rnd } from "@/utils/canvasUtils";

const COUNT = 320;

interface Drop {
  x: number; y: number;
  speed: number; length: number;
  angle: number; opacity: number;
  width: number;
  splash: Splash | null;
}
interface SplashParticle {
  angle: number; speed: number;
  life: number; decay: number; r: number;
}
interface Splash { x: number; y: number; particles: SplashParticle[] }

function createDrop(w: number, h: number, fromTop = false): Drop {
  const speed = rnd(10, 26);
  return {
    x: rnd(-60, w + 60),
    y: fromTop ? rnd(-200, -10) : rnd(0, h),
    speed,
    length:  rnd(14, 36) * (speed / 18),
    angle:   rnd(0.14, 0.28),
    opacity: rnd(0.65, 1.0),
    width:   rnd(1.4, 2.4),
    splash:  null,
  };
}

function createSplash(x: number, y: number): Splash {
  return {
    x, y,
    particles: Array.from({ length: Math.floor(rnd(4, 7)) }, () => ({
      angle: rnd(Math.PI * 1.05, Math.PI * 1.95),
      speed: rnd(1.2, 3.5),
      life:  1.0,
      decay: rnd(0.04, 0.08),
      r:     rnd(1.5, 3.5),
    })),
  };
}

export function useRain(
  ctx: CanvasRenderingContext2D | null,
  width: number,
  height: number,
  active: boolean,
  night = false
) {
  const state = useRef<{ drops: Drop[]; splashes: Splash[] } | null>(null);

  useEffect(() => {
    if (!active) { state.current = null; return; }
    state.current = {
      drops:    Array.from({ length: COUNT }, () => createDrop(width, height, false)),
      splashes: [],
    };
  }, [active, width, height]);

  function draw() {
    if (!ctx || !state.current) return;
    const { drops, splashes } = state.current;

    const c0 = night ? "rgba(140,170,220," : "rgba(20,80,180,";
    const c1 = night ? "rgba(160,200,240," : "rgba(40,120,220,";
    const c2 = night ? "rgba(190,215,255," : "rgba(120,190,255,";
    const sc  = night ? "rgba(160,190,230," : "rgba(30,100,210,";

    ctx.save();
    ctx.lineCap = "round";
    for (const d of drops) {
      const dx = Math.sin(d.angle) * d.length;
      const dy = Math.cos(d.angle) * d.length;
      const grad = ctx.createLinearGradient(d.x, d.y, d.x + dx, d.y + dy);
      grad.addColorStop(0,    `${c0}${d.opacity})`);
      grad.addColorStop(0.45, `${c1}${d.opacity * 0.8})`);
      grad.addColorStop(1,    `${c2}${d.opacity * 0.25})`);
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + dx, d.y + dy);
      ctx.strokeStyle = grad;
      ctx.lineWidth   = d.width;
      ctx.stroke();

      d.x += Math.sin(d.angle) * d.speed;
      d.y += Math.cos(d.angle) * d.speed;
      if (d.y > height + 10) {
        d.splash = createSplash(d.x, height - 1);
        Object.assign(d, createDrop(width, height, true));
      }
      if (d.x > width + 80 || d.x < -80)
        Object.assign(d, createDrop(width, height, true));
    }
    ctx.restore();

    for (const d of drops) {
      if (d.splash) { splashes.push(d.splash); d.splash = null; }
    }
    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      let allDead = true;
      for (const p of s.particles) {
        if (p.life <= 0) continue;
        allDead = false;
        p.life  -= p.decay;
        p.speed *= 0.86;
        const t  = 1 - p.life;
        const px = s.x + Math.cos(p.angle) * t * 24 * p.speed;
        const py = s.y + Math.sin(p.angle) * t * 24 * p.speed;
        ctx.beginPath();
        ctx.arc(px, py, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `${sc}${p.life * 0.75})`;
        ctx.fill();
      }
      if (allDead) splashes.splice(i, 1);
    }
  }

  return { draw };
}
