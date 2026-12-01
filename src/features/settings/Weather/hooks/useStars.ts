"use client";

import { useEffect, useRef } from "react";
import { rnd } from "@/utils/canvasUtils";

const COUNT = 280;

interface Star {
  x: number; y: number;
  r: number;
  baseOpacity: number;
  opacity: number;
  twinkleDelta: number;
  twinkleSpeed: number;
  // shooting star data (rare)
  isShooting: boolean;
  sx: number; sy: number;        // start position
  tx: number; ty: number;        // target position
  progress: number;
  trailLength: number;
  shootingDelay: number;
}

function createStar(w: number, h: number): Star {
  const r = rnd(0.4, 2.2);
  const base = rnd(0.3, 1.0);
  return {
    x: rnd(0, w),
    y: rnd(0, h * 0.85),
    r,
    baseOpacity: base,
    opacity: base,
    twinkleDelta: rnd(0.004, 0.018) * (Math.random() < 0.5 ? 1 : -1),
    twinkleSpeed: rnd(0.5, 2.0),
    isShooting: false,
    sx: 0, sy: 0, tx: 0, ty: 0,
    progress: 2, // >1 = inactive
    trailLength: rnd(80, 200),
    shootingDelay: Math.floor(rnd(200, 2000)),
  };
}

export function useStars(
  ctx: CanvasRenderingContext2D | null,
  width: number,
  height: number,
  active: boolean
) {
  const starsRef = useRef<Star[]>([]);
  const tickRef  = useRef(0);

  useEffect(() => {
    if (!active) { starsRef.current = []; return; }
    starsRef.current = Array.from({ length: COUNT }, () => createStar(width, height));
  }, [active, width, height]);

  function draw() {
    if (!ctx || !active) return;
    const stars = starsRef.current;
    tickRef.current++;

    for (const s of stars) {
      // Twinkle
      s.opacity += s.twinkleDelta * s.twinkleSpeed;
      if (s.opacity < 0.1 || s.opacity > 1.0) s.twinkleDelta *= -1;
      s.opacity = Math.max(0.1, Math.min(1.0, s.opacity));

      // ── Shooting star logic ──────────────────────────────────────────────
      if (!s.isShooting) {
        s.shootingDelay--;
        if (s.shootingDelay <= 0 && Math.random() < 0.001) {
          s.isShooting  = true;
          s.sx = rnd(width * 0.1, width * 0.8);
          s.sy = rnd(height * 0.02, height * 0.3);
          s.tx = s.sx + rnd(120, 280);
          s.ty = s.sy + rnd(60, 160);
          s.progress  = 0;
          s.trailLength = rnd(80, 220);
        }
      }

      if (s.isShooting) {
        s.progress += 0.022;
        const t  = Math.min(s.progress, 1);
        const cx = s.sx + (s.tx - s.sx) * t;
        const cy = s.sy + (s.ty - s.sy) * t;

        // Angle
        const ang = Math.atan2(s.ty - s.sy, s.tx - s.sx);
        const tail = s.trailLength * Math.min(t, 1 - t) * 2;

        const grad = ctx.createLinearGradient(
          cx - Math.cos(ang) * tail, cy - Math.sin(ang) * tail, cx, cy
        );
        grad.addColorStop(0,   "rgba(255,255,255,0)");
        grad.addColorStop(0.6, "rgba(220,240,255,0.5)");
        grad.addColorStop(1,   "rgba(255,255,255,0.95)");

        ctx.save();
        ctx.lineWidth   = 2;
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(ang) * tail, cy - Math.sin(ang) * tail);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.restore();

        if (s.progress >= 1) {
          s.isShooting  = false;
          s.shootingDelay = Math.floor(rnd(400, 3000));
        }
        continue; // skip normal draw while shooting
      }

      // ── Normal star draw ─────────────────────────────────────────────────
      ctx.save();
      ctx.globalAlpha = s.opacity;

      // Glow for larger stars
      if (s.r > 1.3) {
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        g.addColorStop(0,   "rgba(200,220,255,0.6)");
        g.addColorStop(0.5, "rgba(180,210,255,0.15)");
        g.addColorStop(1,   "rgba(160,200,255,0)");
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      const core = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
      core.addColorStop(0,   "rgba(255,255,255,1)");
      core.addColorStop(0.5, "rgba(210,230,255,0.9)");
      core.addColorStop(1,   "rgba(180,210,255,0.4)");
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();

      ctx.restore();
    }
  }

  return { draw };
}
