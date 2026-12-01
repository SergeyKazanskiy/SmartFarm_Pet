"use client";

import { useRef } from "react";
import { rnd } from "@/utils/canvasUtils";

interface Crater { dx: number; dy: number; r: number; alpha: number }

// Craters are random but seeded once so they don't jump every frame
const CRATERS: Crater[] = Array.from({ length: 9 }, () => ({
  dx:    rnd(-0.55, 0.55),
  dy:    rnd(-0.55, 0.55),
  r:     rnd(0.06, 0.18),
  alpha: rnd(0.18, 0.38),
}));

export function useMoon(
  ctx: CanvasRenderingContext2D | null,
  width: number,
  height: number,
  active: boolean
) {
  const phaseRef = useRef(0); // 0 = full, increases over time (very slowly)

  function draw(tick: number) {
    if (!ctx || !active) return;

    const mx = width  * 0.18;
    const my = height * 0.13;
    const mr = Math.min(width, height) * 0.065;

    // Slow phase shift — purely cosmetic wobble in glow
    phaseRef.current = tick * 0.0008;

    // ── Outer atmospheric glow ───────────────────────────────────────────────
    const atmosphereR = mr * 4.5;
    const atmo = ctx.createRadialGradient(mx, my, mr * 0.8, mx, my, atmosphereR);
    atmo.addColorStop(0,   "rgba(200,220,255,0.22)");
    atmo.addColorStop(0.4, "rgba(160,190,240,0.10)");
    atmo.addColorStop(1,   "rgba(100,140,220,0)");
    ctx.beginPath();
    ctx.arc(mx, my, atmosphereR, 0, Math.PI * 2);
    ctx.fillStyle = atmo;
    ctx.fill();

    // ── Moon disc ────────────────────────────────────────────────────────────
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.clip();

    // Base surface
    const surface = ctx.createRadialGradient(
      mx - mr * 0.28, my - mr * 0.28, 0,
      mx, my, mr
    );
    surface.addColorStop(0,   "#f0f4ff");
    surface.addColorStop(0.5, "#c8d8f0");
    surface.addColorStop(1,   "#8aa8d0");
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = surface;
    ctx.fill();

    // Craters
    for (const c of CRATERS) {
      const cx = mx + c.dx * mr;
      const cy = my + c.dy * mr;
      const cr = c.r * mr;
      const cg = ctx.createRadialGradient(cx - cr * 0.2, cy - cr * 0.2, 0, cx, cy, cr);
      cg.addColorStop(0,   `rgba(100,130,170,${c.alpha})`);
      cg.addColorStop(0.7, `rgba(80,110,155,${c.alpha * 0.6})`);
      cg.addColorStop(1,   `rgba(70,100,145,0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();
    }

    // Shadow limb (crescent effect — very subtle, ~15% shadow on right edge)
    const shadow = ctx.createRadialGradient(mx + mr * 0.6, my, 0, mx + mr * 0.4, my, mr * 1.1);
    shadow.addColorStop(0,   "rgba(5,12,35,0.30)");
    shadow.addColorStop(0.6, "rgba(5,12,35,0.12)");
    shadow.addColorStop(1,   "rgba(5,12,35,0)");
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = shadow;
    ctx.fill();

    ctx.restore();

    // ── Rim highlight ────────────────────────────────────────────────────────
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(230,240,255,0.45)";
    ctx.lineWidth   = mr * 0.04;
    ctx.stroke();
    ctx.restore();
  }

  return { draw };
}
