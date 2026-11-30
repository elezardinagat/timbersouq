"use client";

import { useEffect, useRef } from "react";

/* UAE flag colours + gold accent */
const RED = "#EF3340";
const GREEN = "#00843D";
const GREEN_GLOW = "#2BD46F"; // brighter tint so green reads on a night sky
const WHITE = "#FFFFFF";
const GOLD = "#F6C75B";

const PALETTES: string[][] = [
  [RED, GREEN_GLOW, WHITE], // full flag mix
  [RED, GOLD],
  [GREEN, GREEN_GLOW, GOLD],
  [WHITE, GOLD],
  [RED, WHITE],
];

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: string[];
  trail: number[]; // flat [x0,y0,x1,y1,...]
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 → 0
  decay: number; // per second
  size: number;
  color: string;
  sparkle: boolean;
  trail: number[];
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(arr: T[]) => arr[(Math.random() * arr.length) | 0];

const GRAVITY = 70; // px/s²
const DRAG = 0.985; // per 1/60 s

/**
 * Lightweight fireworks layer. Purely decorative (aria-hidden), transparent
 * background, pauses when the tab is hidden or the hero is off-screen.
 */
export default function FireworksCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let mobile = false;
    let maxParticles = 700;
    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = width < 640;
      maxParticles = mobile ? 220 : 700;
    };
    resize();

    const launch = () => {
      if (rockets.length >= (mobile ? 2 : 4)) return;
      const x = rand(width * 0.12, width * 0.88);
      const targetY = rand(height * 0.1, height * (mobile ? 0.38 : 0.45));
      // v² = 2·g·h, plus a little extra so drag doesn't stop it short.
      const vy = -Math.sqrt(2 * GRAVITY * (height - targetY)) * 1.25;
      rockets.push({
        x,
        y: height,
        vx: rand(-25, 25),
        vy,
        targetY,
        palette: pick(PALETTES),
        trail: [],
      });
    };

    const explode = (r: Rocket) => {
      const room = maxParticles - particles.length;
      const wanted = mobile ? (rand(28, 46) | 0) : (rand(70, 120) | 0);
      const count = Math.min(wanted, room);
      if (count <= 0) return;
      const ring = Math.random() < 0.25;
      const speed = mobile ? rand(90, 140) : rand(120, 200);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + rand(-0.05, 0.05);
        const s = ring ? speed : speed * Math.sqrt(Math.random());
        const color = Math.random() < 0.12 ? GOLD : pick(r.palette);
        particles.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          decay: rand(0.45, 0.8),
          size: rand(1.2, 2.4),
          color,
          sparkle: Math.random() < 0.35,
          trail: [],
        });
      }
    };

    let raf = 0;
    let last = 0;
    let nextLaunch = 0;
    let running = false;
    let onScreen = true;

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const drag = Math.pow(DRAG, dt * 60);

      if (t >= nextLaunch) {
        launch();
        if (!mobile && Math.random() < 0.25) launch(); // occasional double
        nextLaunch = t + rand(mobile ? 900 : 550, mobile ? 2000 : 1500);
      }

      // Fade the previous frame instead of clearing → soft afterglow.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      // Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push(r.x, r.y);
        if (r.trail.length > 16) r.trail.splice(0, 2);
        r.vy += GRAVITY * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;

        ctx.strokeStyle = "rgba(255,226,160,0.75)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r.trail[0], r.trail[1]);
        for (let k = 2; k < r.trail.length; k += 2) ctx.lineTo(r.trail[k], r.trail[k + 1]);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push(p.x, p.y);
        if (p.trail.length > (mobile ? 6 : 10)) p.trail.splice(0, 2);
        p.vx *= drag;
        p.vy = p.vy * drag + GRAVITY * 0.55 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        let alpha = p.life;
        // Sparkle fade-out: twinkle during the last 40% of life.
        if (p.sparkle && p.life < 0.4) alpha *= Math.random() < 0.5 ? 1 : 0.15;

        ctx.globalAlpha = alpha * 0.55;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.trail[0], p.trail[1]);
        for (let k = 2; k < p.trail.length; k += 2) ctx.lineTo(p.trail[k], p.trail[k + 1]);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.6 + p.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const start = () => {
      if (running || document.hidden || !onScreen) return;
      running = true;
      last = performance.now();
      nextLaunch = last + 300;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);

    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      io.disconnect();
      rockets.length = 0;
      particles.length = 0;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
