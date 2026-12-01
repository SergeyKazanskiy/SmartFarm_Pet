import type { TimeOfDay, Precipitation } from "@/types/weather";

export function rnd(a: number, b: number): number {
  return a + Math.random() * (b - a);
}

// ── Sky ───────────────────────────────────────────────────────────────────────
export function drawSky(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  timeOfDay: TimeOfDay,
  precipitation: Precipitation
) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);

  if (timeOfDay === "night") {
    grad.addColorStop(0,   "#020818");
    grad.addColorStop(0.4, "#060f2e");
    grad.addColorStop(1,   "#0d1a3a");
  } else if (precipitation === "snow") {
    grad.addColorStop(0,   "#9bbfd4");
    grad.addColorStop(0.5, "#c2daea");
    grad.addColorStop(1,   "#deeef7");
  } else {
    grad.addColorStop(0,   "#29aee8");
    grad.addColorStop(0.5, "#6dcef5");
    grad.addColorStop(1,   "#b8e8fb");
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

// ── Sun ───────────────────────────────────────────────────────────────────────
export function drawSun(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tick: number
) {
  const sx = width * 0.84;
  const sy = height * 0.12;
  const sr = Math.min(width, height) * 0.07;

  const glow = ctx.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 3.5);
  glow.addColorStop(0,   "rgba(255,245,120,0.5)");
  glow.addColorStop(0.5, "rgba(255,220,50,0.18)");
  glow.addColorStop(1,   "rgba(255,200,0,0)");
  ctx.beginPath();
  ctx.arc(sx, sy, sr * 3.5, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  const disc = ctx.createRadialGradient(sx - sr * 0.3, sy - sr * 0.3, 0, sx, sy, sr);
  disc.addColorStop(0,   "#fffbcc");
  disc.addColorStop(0.4, "#ffe033");
  disc.addColorStop(1,   "#ffb800");
  ctx.beginPath();
  ctx.arc(sx, sy, sr, 0, Math.PI * 2);
  ctx.fillStyle = disc;
  ctx.fill();

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(tick * 0.004);
  for (let i = 0; i < 12; i++) {
    const a     = (i / 12) * Math.PI * 2;
    const inner = sr * 1.25;
    const outer = sr * (1.75 + 0.2 * Math.sin(tick * 0.018 + i));
    ctx.lineWidth   = rnd(1.8, 3.2);
    ctx.strokeStyle = "rgba(255,228,50,0.6)";
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
    ctx.stroke();
  }
  ctx.restore();
}

// ── Cloud ─────────────────────────────────────────────────────────────────────
interface Puff { dx: number; dy: number; r: number }

export interface Cloud {
  x: number; y: number;
  scale: number; speed: number; alpha: number;
  puffs: Puff[];
}

export function createCloud(width: number, height: number, forceX?: number): Cloud {
  const scale = rnd(0.7, 1.6);
  return {
    x:     forceX !== undefined ? forceX : rnd(-200, width + 200),
    y:     rnd(height * 0.04, height * 0.3),
    scale,
    speed: rnd(0.12, 0.38) / scale,
    alpha: rnd(0.82, 0.98),
    puffs: Array.from({ length: Math.floor(rnd(4, 7)) }, () => ({
      dx: rnd(-85, 85),
      dy: rnd(-20, 20),
      r:  rnd(30, 65),
    })),
  };
}

export function drawCloud(ctx: CanvasRenderingContext2D, c: Cloud, night = false) {
  ctx.save();
  ctx.globalAlpha = c.alpha;
  ctx.translate(c.x, c.y);
  ctx.scale(c.scale, c.scale);
  ctx.shadowColor   = night ? "rgba(30,60,120,0.4)" : "rgba(80,150,210,0.22)";
  ctx.shadowBlur    = 20;
  ctx.shadowOffsetY = 12;

  for (const p of c.puffs) {
    const g = ctx.createRadialGradient(p.dx, p.dy - p.r * 0.2, p.r * 0.08, p.dx, p.dy, p.r);
    if (night) {
      g.addColorStop(0,    "rgba(60,80,130,0.95)");
      g.addColorStop(0.55, "rgba(40,60,110,0.85)");
      g.addColorStop(1,    "rgba(20,35,75,0.4)");
    } else {
      g.addColorStop(0,    "rgba(255,255,255,1)");
      g.addColorStop(0.55, "rgba(238,248,255,0.95)");
      g.addColorStop(1,    "rgba(200,232,255,0.45)");
    }
    ctx.beginPath();
    ctx.arc(p.dx, p.dy, p.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
  ctx.restore();
}

export function tickCloud(c: Cloud, width: number, height: number) {
  c.x += c.speed;
  if (c.x > width + 320) Object.assign(c, createCloud(width, height, -320));
}
